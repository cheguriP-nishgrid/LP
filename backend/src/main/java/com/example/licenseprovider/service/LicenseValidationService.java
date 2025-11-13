package com.example.licenseprovider.service;

import com.example.licenseprovider.dto.LicenseValidateRequest;
import com.example.licenseprovider.dto.LicenseValidateResponse;
import com.example.licenseprovider.models.Client;
import com.example.licenseprovider.models.License;
import com.example.licenseprovider.models.LicenseLog;
import com.example.licenseprovider.repositories.LicenseLogRepository;
import com.example.licenseprovider.repositories.LicenseRepository;
import jakarta.servlet.http.HttpServletRequest;
import com.example.licenseprovider.service.ValidationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
public class LicenseValidationService {

    @Autowired
    private LicenseRepository licenseRepository;

    @Autowired
    private LicenseLogRepository licenseLogRepository;

    @Transactional
    public LicenseValidateResponse validateLicense(LicenseValidateRequest request, HttpServletRequest httpServletRequest) {
        String clientIp = httpServletRequest.getRemoteAddr();

        License license = licenseRepository.findByLicenseKey(request.getLicenseKey())
                .orElseThrow(() -> {
                    logAttempt(request.getLicenseKey(), clientIp, LicenseLog.ValidationStatus.FAILED, "Invalid License Key");
                    throw new ValidationException("Invalid License Key", "FAILED");
                });

        if (license.getStatus() == License.LicenseStatus.BLOCKED) {
            logAttempt(license.getLicenseKey(), clientIp, LicenseLog.ValidationStatus.BLOCKED, "License is blocked");
            throw new ValidationException("This license is blocked or suspended.", "BLOCKED");
        }

        if (license.getEndDate().isBefore(LocalDate.now())) {
            license.setStatus(License.LicenseStatus.EXPIRED);
            licenseRepository.save(license);
            logAttempt(license.getLicenseKey(), clientIp, LicenseLog.ValidationStatus.EXPIRED, "License has expired");
            throw new ValidationException("License has expired", "EXPIRED");
        }

        if (license.getSystemId() == null) {
            license.setSystemId(request.getSystemId());
            licenseRepository.save(license);
            logAttempt(license.getLicenseKey(), clientIp, LicenseLog.ValidationStatus.SUCCESS, "License activated successfully");
        } else if (!license.getSystemId().equals(request.getSystemId())) {
            logAttempt(license.getLicenseKey(), clientIp, LicenseLog.ValidationStatus.FAILED, "System ID mismatch");
            throw new ValidationException("License key is already in use on a different system.", "FAILED");
        } else {
            logAttempt(license.getLicenseKey(), clientIp, LicenseLog.ValidationStatus.SUCCESS, "Validation successful (re-validation)");
        }

        Client client = license.getClient();

        return LicenseValidateResponse.builder()
                .uniqueId(license.getUniqueId())
                .licenseKey(license.getLicenseKey())
                .systemId(license.getSystemId())
                .fullName(client.getFullName())
                .companyName(client.getCompanyName())
                .emailAddress(client.getEmail())
                .startDate(license.getStartDate().toString())
                .endDate(license.getEndDate().toString())
                .build();
    }

    private void logAttempt(String licenseKey, String clientIp, LicenseLog.ValidationStatus status, String message) {
        LicenseLog log = new LicenseLog();
        log.setLicenseKey(licenseKey);
        log.setClientIp(clientIp);
        log.setValidationStatus(status);
        log.setMessage(message);
        licenseLogRepository.save(log);
    }
}