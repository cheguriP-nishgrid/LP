package com.example.licenseprovider.dto;

import com.example.licenseprovider.models.License;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class LicenseGenerateRequest {
    @NotNull(message = "Client ID is required")
    private Long clientId;

    @NotNull(message = "Start Date is required")
    @FutureOrPresent(message = "Start Date must be today or in the future")
    private LocalDate startDate;

    @NotNull(message = "End Date is required")
    @Future(message = "End Date must be in the future")
    private LocalDate endDate;

    @NotNull(message = "Payment Status is required")
    private License.PaymentStatus paymentStatus;

    @NotNull(message = "Auto-Suspend flag is required")
    private Boolean autoSuspend;
}