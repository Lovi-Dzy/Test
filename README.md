# Test - 简单 Spring Boot Web 示例

这是一个最小的 Spring Boot + Thymeleaf Web 示例，包含：

- 一个根控制器 `HomeController`，返回 `index.html`。
- 一个 Thymeleaf 模板 `src/main/resources/templates/index.html`。
- 一个静态 CSS 文件 `src/main/resources/static/css/style.css`。
- 单元测试 `src/test/java/com/lovi/test/HomeControllerTest.java`，使用 MockMvc 验证 `/` 返回 200 并包含欢迎文字。

快速运行（Windows cmd.exe）：

- 运行测试：

```bat
mvn test
```

- 启动应用（开发模式）：

```bat
mvn spring-boot:run
```

- 打包并以 jar 运行：

```bat
mvn package
java -jar target\Test-0.0.1-SNAPSHOT.jar
```

在启动后，打开浏览器访问：http://localhost:8080/

如果需要停止运行的应用（找出 8080 监听并结束进程）：

```bat
netstat -ano | findstr ":8080"
:: 假设看到 PID 为 1234
taskkill /PID 1234 /F
```

常见下一步建议：

- 添加一个简单的表单页面（POST 处理 + 验证）。
- 为容器化添加 Dockerfile。

Docker 使用（构建并运行镜像）：

```bat
:: 在项目根目录下构建镜像（镜像名 test-app）
docker build -t test-app .

:: 运行镜像并映射端口到宿主机 8080
docker run -p 8080:8080 test-app
```
