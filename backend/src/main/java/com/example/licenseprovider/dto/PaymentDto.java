package com.example.licenseprovider.dto;

import com.example.licenseprovider.models.Payment;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class PaymentDto {
    private Long id;
    private Long clientId;
    private Long licenseId;
    private String clientCompanyName;
    private String licenseKey;
    private BigDecimal amountPaid;
    private BigDecimal totalAmount;
    private Payment.PaymentMode paymentMode;
    private LocalDateTime paymentDate;
    private String remarks;
}