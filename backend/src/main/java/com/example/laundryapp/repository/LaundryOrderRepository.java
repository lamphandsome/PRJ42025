package com.example.laundryapp.repository;

import com.example.laundryapp.entity.LaundryOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface LaundryOrderRepository extends JpaRepository<LaundryOrder, Long> {
    List<LaundryOrder> findAllByUser_Id(Integer user_id);
    // Tổng doanh thu theo tháng (mỗi tháng 1 dòng)
    @Query("SELECT MONTH(o.orderDate) AS month, SUM(o.totalPrice) AS revenue " +
            "FROM LaundryOrder o " +
            "WHERE YEAR(o.orderDate) = :year " +
            "GROUP BY MONTH(o.orderDate) " +
            "ORDER BY MONTH(o.orderDate)")
    List<Object[]> getRevenueByMonth(int year);

    // Tổng doanh thu theo năm
    @Query("SELECT YEAR(o.orderDate) AS year, SUM(o.totalPrice) AS revenue " +
            "FROM LaundryOrder o " +
            "GROUP BY YEAR(o.orderDate) " +
            "ORDER BY YEAR(o.orderDate)")
    List<Object[]> getRevenueByYear();

    // Tổng doanh thu theo ngày trong tháng
    @Query("SELECT DAY(o.orderDate) AS day, SUM(o.totalPrice) AS revenue " +
            "FROM LaundryOrder o " +
            "WHERE MONTH(o.orderDate) = :month AND YEAR(o.orderDate) = :year " +
            "GROUP BY DAY(o.orderDate) " +
            "ORDER BY DAY(o.orderDate)")
    List<Object[]> getRevenueByDay(int month, int year);
}