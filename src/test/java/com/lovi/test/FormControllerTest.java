package com.lovi.test;

import com.lovi.test.model.ContactMessage;
import com.lovi.test.repository.ContactMessageRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class FormControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ContactMessageRepository repository;

    @Test
    public void getContactForm() throws Exception {
        mockMvc.perform(get("/contact"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("联系表单")));
    }

    @Test
    public void postValidForm() throws Exception {
        ContactMessage saved = new ContactMessage("测试用户","test@example.com","hello", Instant.now());
        saved.setId("abc123");
        when(repository.save(any(ContactMessage.class))).thenReturn(saved);

        mockMvc.perform(post("/contact")
                .param("name", "测试用户")
                .param("email", "test@example.com")
                .param("message", "hello"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("提交成功")))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("测试用户")));
    }

    @Test
    public void postInvalidForm() throws Exception {
        mockMvc.perform(post("/contact")
                .param("name", "")
                .param("email", "not-an-email"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("姓名不能为空")))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("邮箱格式不正确")));
    }
}
