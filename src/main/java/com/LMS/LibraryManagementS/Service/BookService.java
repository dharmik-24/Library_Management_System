package com.LMS.LibraryManagementS.Service;

import com.LMS.LibraryManagementS.Entity.Book;
import com.LMS.LibraryManagementS.Repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {

    @Autowired
    BookRepository bookRepository;

    public List<Book> getAllBook(){
        return bookRepository.findAll();
    }

    public Book getBookById(int id){
        return bookRepository.findById(id)
                .orElse(null);
    }

    public Book saveOrUpdate(Book book){
        return bookRepository.save(book);
    }

    public void deleteBookById(int id){
        bookRepository.findById(id)
                .orElse(null);
        bookRepository.deleteById(id);
    }

    public long count() {
        return bookRepository.count();
    }
}
