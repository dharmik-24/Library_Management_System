package com.LMS.LibraryManagementS.Repository;

import com.LMS.LibraryManagementS.Entity.Author;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthorRepository extends JpaRepository<Author , Integer> {
}
