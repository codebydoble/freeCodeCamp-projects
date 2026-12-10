# What Is an API, and What Are Web APIs?

Let's learn about APIs and why they’re essential for web development. API stands for Application Programming Interface. APIs establish a set of rules and protocols that allow software applications to communicate with each other and exchange data efficiently.

You can think of them as constructs that allow developers to create more complex functionality based on simpler building blocks that are already implemented.

There are various types of APIs. Web APIs are specifically designed for web applications. There are different types of web APIs for client-side JavaScript development. They are not part of JavaScript itself.

These types of APIs are often divided into two main categories: browser APIs and third-party APIs.

Browser APIs expose data from the browser. As a web developer, you can access and manipulate this data using JavaScript.

They also provide access to various functionalities, such as manipulating the structure of the website, handling events, working with storage, and communicating with the network.

Some examples of commonly used Browser APIs include:

The DOM API, which you can use to manipulate HTML elements, their styles, and attributes. You will learn much more about the DOM in the coming lessons. It’s a core concept in web development.

The Storage API, to store data locally on the user’s device.

And more.

There are various browser APIs that you can use to handle user interactions and to get more information from the browser, like the user's current location.

You can also work with other types of elements, such as video and audio.

Browser APIs can be helpful tools for building powerful web applications. They already come built into the browser.

But you can also use third-party APIs, which are not built into the browser by default. To use them, you need to retrieve their code in some way. Typically, they come with detailed documentation explaining how to use their services.

An example is the Google Maps API, which you can use to display interactive maps on your website.

There are various types of third-party web APIs, including weather APIs, social media APIs, payment APIs, data APIs, translation APIs, and more. You just need to find the API that fits your needs.

Web APIs are essential tools for building modern web applications that can interact with various services and data sources. By learning how to leverage their power, you will expand your toolset for creating dynamic and engaging websites.s

APIs (Application Programming Interfaces) are generally categorized by **architecture**, **protocol**, or **access level**. There is no single exhaustive list, but here are the primary types used in modern software development.

### 1. By Architecture (Most Common)

#### **REST (Representational State Transfer)**

- **Description:** The most popular type of API. It uses standard HTTP methods (GET, POST, PUT, DELETE) to interact with resources identified by URLs.
- **Key Feature:** Stateless (each request contains all information needed).
- **Data Format:** Usually JSON.
- **Use Case:** Web services, mobile apps, public APIs.

#### **GraphQL**

- **Description:** A query language for APIs. Instead of multiple endpoints, there is a single endpoint where the client specifies exactly what data it needs.
- **Key Feature:** Prevents over-fetching (getting too much data) or under-fetching (needing multiple requests).
- **Use Case:** Complex data structures, mobile apps with limited bandwidth, frontend-heavy applications.

#### **gRPC (Remote Procedure Call)**

- **Description:** A high-performance RPC framework developed by Google. It uses **Protocol Buffers** (binary serialization) instead of JSON.
- **Key Feature:** Very fast, strongly typed, supports bidirectional streaming.
- **Use Case:** Microservices communication, internal system-to-system calls, mobile apps requiring low latency.

#### **SOAP (Simple Object Access Protocol)**

- **Description:** A protocol specification for exchanging structured information in web services. It uses XML exclusively.
- **Key Feature:** Strict standards, built-in security (WS-Security), and reliability (ACID transactions).
- **Use Case:** Enterprise applications, financial services, legacy systems where security and reliability are critical over speed.

---

### 2. By Access/Scope

#### **Public (Open) APIs**

- **Description:** Available to any developer. Often used for marketing or ecosystem building.
- **Examples:** Twitter API, Stripe API, Google Maps API.

#### **Private (Internal) APIs**

- **Description:** Used within an organization to connect systems (e.g., frontend to backend, or microservice to microservice). Not exposed to the public.
- **Examples:** Internal HR system API, internal payment gateway.

#### **Partner APIs**

- **Description:** Shared with specific business partners. Requires approval and authentication.
- **Examples:** eBay sharing inventory data with Amazon affiliates.

#### **Composite (Aggregator) APIs**

- **Description:** Combines multiple backend APIs into a single API endpoint to optimize client-side requests.
- **Use Case:** A "User Profile" API that fetches data from User DB, Preferences DB, and Activity DB simultaneously.

---

### 3. By Protocol/Style

#### **WebSockets**

- **Description:** Enables full-duplex communication channels over a single TCP connection.
- **Key Feature:** Persistent connection; real-time data flow.
- **Use Case:** Chat apps, live stock tickers, online gaming, collaborative editing.

#### **Server-Sent Events (SSE)**

- **Description:** A standard allowing a web page to get updates from a server. It is unidirectional (server to client).
- **Use Case:** News feeds, social media notifications.

#### **Webhooks**

- **Description:** A user-defined HTTP callback. The server "pushes" data to the client when an event occurs, rather than the client polling for it.
- **Use Case:** GitHub notification on push, Stripe payment confirmation.

#### **CLI APIs (Command Line Interfaces)**

- **Description:** APIs exposed via command-line tools.
- **Use Case:** `git`, `docker`, `kubectl`.

---

### Summary Table

| Type          | Protocol   | Data Format       | Best For                                      |
| :------------ | :--------- | :---------------- | :-------------------------------------------- |
| **REST**      | HTTP/HTTPS | JSON, XML         | General web/mobile services                   |
| **GraphQL**   | HTTP/HTTPS | JSON              | Flexible data queries, reducing over-fetching |
| **gRPC**      | HTTP/2     | Protobuf (Binary) | High-performance microservices                |
| **SOAP**      | HTTP/SMTP  | XML               | Enterprise, high-security transactions        |
| **WebSocket** | WebSocket  | Text/Binary       | Real-time, bidirectional communication        |
| **Webhook**   | HTTP       | JSON/XML          | Event-driven notifications                    |

### Which one should you choose?

- **For public APIs:** REST (simplicity) or GraphQL (flexibility).
- **For internal microservices:** gRPC (speed) or REST (ease of debugging).
- **For real-time chat:** WebSockets.
- **For financial/enterprise legacy:** SOAP.
