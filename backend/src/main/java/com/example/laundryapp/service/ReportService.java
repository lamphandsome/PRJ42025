package com.example.laundryapp.service;


import com.example.laundryapp.repository.LaundryOrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final LaundryOrderRepository orderRepository;

    public List<Map<String, Object>> getRevenueByMonth(int year) {
        List<Object[]> results = orderRepository.getRevenueByMonth(year);
        List<Map<String, Object>> list = new ArrayList<>();
        for (Object[] row : results) {
            Map<String, Object> map = new HashMap<>();
            map.put("month", row[0]);
            map.put("revenue", row[1]);
            list.add(map);
        }
        return list;
    }

    public List<Map<String, Object>> getRevenueByYear() {
        List<Object[]> results = orderRepository.getRevenueByYear();
        List<Map<String, Object>> list = new ArrayList<>();
        for (Object[] row : results) {
            Map<String, Object> map = new HashMap<>();
            map.put("year", row[0]);
            map.put("revenue", row[1]);
            list.add(map);
        }
        return list;
    }

    public List<Map<String, Object>> getRevenueByDay(int month, int year) {
        List<Object[]> results = orderRepository.getRevenueByDay(month, year);
        List<Map<String, Object>> list = new ArrayList<>();
        for (Object[] row : results) {
            Map<String, Object> map = new HashMap<>();
            map.put("day", row[0]);
            map.put("revenue", row[1]);
            list.add(map);
        }
        return list;
    }
}

