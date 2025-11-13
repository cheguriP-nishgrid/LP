package com.example.licenseprovider.dto;

import com.example.licenseprovider.models.License.LicenseStatus;
import com.example.licenseprovider.models.License.PaymentStatus;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class LicenseDto {
    private Long id;
    private String licenseKey;
    private Long clientId;
    private String clientCompanyName;
    private LocalDate startDate;
    private LocalDate endDate;
    private LicenseStatus status;
    private String generatedBy;
    private LocalDateTime generatedAt;
    private String uniqueId;
    private String systemId;

    private PaymentStatus paymentStatus;
    private BigDecimal paidPercentage;
    private boolean autoSuspend;
}