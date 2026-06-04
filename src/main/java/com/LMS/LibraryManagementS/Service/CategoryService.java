package com.LMS.LibraryManagementS.Service;

import com.LMS.LibraryManagementS.Entity.Category;
import com.LMS.LibraryManagementS.Repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    @Autowired
    CategoryRepository categoryRepository;

    public List<Category> getAllCategory(){
        return categoryRepository.findAll();
    }

    public Category getCategoryById(int id){
        return categoryRepository.findById(id)
                .orElse(null);
    }

    public Category saveOrUpdate(Category category){
        return categoryRepository.save(category);
    }

    public void deleteCategoryById(int id){
        categoryRepository.findById(id)
                .orElse(null);
        categoryRepository.deleteById(id);
    }

}
