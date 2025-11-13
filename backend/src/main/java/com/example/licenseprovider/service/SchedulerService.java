package com.example.licenseprovider.service;

import com.example.licenseprovider.models.License;
import com.example.licenseprovider.repositories.LicenseRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class SchedulerService {

    private static final Logger log = LoggerFactory.getLogger(SchedulerService.class);

    @Autowired
    private LicenseRepository licenseRepository;

    @Scheduled(cron = "0 0 2 * * ?")
    @Transactional
    public void autoBlockUnpaidLicenses() {
        log.info("Running Auto-Block Scheduler...");

        List<License> licensesToReview = licenseRepository.findByStatusAndAutoSuspendAndPaymentStatusNot(
                License.LicenseStatus.ACTIVE,
                true,
                License.PaymentStatus.PAID
        );

        int blockCount = 0;
        for (License license : licensesToReview) {
            LocalDate gracePeriodEnd = license.getStartDate().plusDays(30);

            if (LocalDate.now().isAfter(gracePeriodEnd)) {
                license.setStatus(License.LicenseStatus.BLOCKED);
                licenseRepository.save(license);
                log.warn("Blocked License ID: {}. Reason: Grace period ended.", license.getId());
                blockCount++;
            }
        }
        log.info("Auto-Block Scheduler finished. Blocked {} licenses.", blockCount);
    }
}