package com.example.laundryapp.controller;

import com.example.laundryapp.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/report")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/month/{year}")
    public List<Map<String, Object>> getRevenueByMonth(@PathVariable int year) {
        return reportService.getRevenueByMonth(year);
    }

    @GetMapping("/year")
    public List<Map<String, Object>> getRevenueByYear() {
        return reportService.getRevenueByYear();
    }

    @GetMapping("/day")
    public List<Map<String, Object>> getRevenueByDay(
            @RequestParam int month,
            @RequestParam int year) {
        return reportService.getRevenueByDay(month, year);
    }
}

