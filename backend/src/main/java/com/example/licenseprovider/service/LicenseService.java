package com.example.licenseprovider.service;

import com.example.licenseprovider.dto.LicenseDto;
import com.example.licenseprovider.dto.LicenseGenerateRequest;
import com.example.licenseprovider.models.Client;
import com.example.licenseprovider.models.License;
import com.example.licenseprovider.repositories.ClientRepository;
import com.example.licenseprovider.repositories.LicenseRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class LicenseService {

    @Autowired
    private LicenseRepository licenseRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Transactional
    public LicenseDto generateLicense(LicenseGenerateRequest request, String adminUsername) {
        Client client = clientRepository.findById(request.getClientId())
                .orElseThrow(() -> new RuntimeException("Client not found with id: " + request.getClientId()));

        License license = new License();
        license.setClient(client);
        license.setStartDate(request.getStartDate());
        license.setEndDate(request.getEndDate());
        license.setGeneratedBy(adminUsername);

        license.setPaymentStatus(request.getPaymentStatus());
        license.setAutoSuspend(request.getAutoSuspend());

        if (request.getPaymentStatus() == License.PaymentStatus.PAID) {
            license.setPaidPercentage(new BigDecimal("100.00"));
        } else {
            license.setPaidPercentage(BigDecimal.ZERO);
        }

        license.setStatus(License.LicenseStatus.ACTIVE);
        license.setLicenseKey(generateUniqueLicenseKey());
        license.setUniqueId(UUID.randomUUID().toString());

        License savedLicense = licenseRepository.save(license);
        return mapEntityToDto(savedLicense);
    }

    @Transactional(readOnly = true)
    public List<LicenseDto> getAllLicenses() {
        return licenseRepository.findAll().stream()
                .map(this::mapEntityToDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public LicenseDto getLicenseById(Long id) {
        License license = licenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("License not found with id: " + id));
        return mapEntityToDto(license);
    }

    @Transactional
    public LicenseDto blockLicense(Long id) {
        License license = licenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("License not found"));
        license.setStatus(License.LicenseStatus.BLOCKED);
        License savedLicense = licenseRepository.save(license);
        return mapEntityToDto(savedLicense);
    }

    @Transactional
    public LicenseDto unblockLicense(Long id) {
        License license = licenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("License not found"));

        if (license.getEndDate().isAfter(LocalDate.now())) {
            license.setStatus(License.LicenseStatus.ACTIVE);
        } else {
            license.setStatus(License.LicenseStatus.EXPIRED);
        }
        License savedLicense = licenseRepository.save(license);
        return mapEntityToDto(savedLicense);
    }

    private String generateUniqueLicenseKey() {
        return "NISH-"
                + UUID.randomUUID().toString().substring(0, 6).toUpperCase()
                + "-"
                + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
    }

    private LicenseDto mapEntityToDto(License license) {
        LicenseDto dto = new LicenseDto();
        BeanUtils.copyProperties(license, dto);
        dto.setClientId(license.getClient().getId());
        dto.setClientCompanyName(license.getClient().getCompanyName());

        if (license.getPaidPercentage() == null) {
            dto.setPaidPercentage(BigDecimal.ZERO);
        }

        return dto;
    }
}