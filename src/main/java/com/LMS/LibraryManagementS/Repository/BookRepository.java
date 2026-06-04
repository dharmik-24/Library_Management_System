package com.LMS.LibraryManagementS.Repository;

import com.LMS.LibraryManagementS.Entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepository extends JpaRepository<Book, Integer> {
}
