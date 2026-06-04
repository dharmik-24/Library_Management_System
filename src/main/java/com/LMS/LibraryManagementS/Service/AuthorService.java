package com.LMS.LibraryManagementS.Service;

import com.LMS.LibraryManagementS.Entity.Author;
import com.LMS.LibraryManagementS.Repository.AuthorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class AuthorService {
    @Autowired
    AuthorRepository authorRepository;


    public List<Author> getAllAuthor(){
        return authorRepository.findAll();
    }

    public Author getAuthorById(int id){
        return authorRepository.findById(id)
                .orElse(null);
    }

    public Author saveOrUpdate(Author author){
        return authorRepository.save(author);
    }

    public void deleteAuthorById(int id){
        authorRepository.findById(id)
                .orElse(null);
        authorRepository.deleteById(id);
    }

    public long count() {
        return authorRepository.count();
    }
}
