package com.example.laundryapp.repository;

import com.example.laundryapp.entity.User;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface IAccountRepo extends CrudRepository<User, Integer> {
    List<User> findAllByUsernameContaining(String username);

    @Query(value = "select a from User a where a.username like concat('%',:name,'%')")
    List<User> findAllByUsernameHQL(@Param("name") String username);

    User findByUsernameAndActive(String username, String active);
    User findByUsername(String username);
    // 🔒 Cập nhật trạng thái active (khóa hoặc mở khóa)
    @Transactional
    @Modifying
    @Query("UPDATE User u SET u.active = :active WHERE u.id = :id")
    int updateActiveStatus(@Param("id") Integer id, @Param("active") String active);

    // 🔐 Cập nhật mật khẩu
    @Transactional
    @Modifying
    @Query("UPDATE User u SET u.password = :password WHERE u.id = :id")
    int updatePassword(@Param("id") Integer id, @Param("password") String password);
}
