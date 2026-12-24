--
-- PostgreSQL database dump
--

\restrict rp9KbaDDGpHTTHMItUXVMXJz64Oq8ItAy4CGHGm4vc6GcoFyYP68hFJkTxXq6vP

-- Dumped from database version 19.0
-- Dumped by pg_dump version 19.0

-- Started on 2026-12-24 20:38:05

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 5058 (class 0 OID 16392)
-- Dependencies: 226
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (user_id, full_name, email, created_at) FROM stdin;
1	Nguyễn Văn Hùng	hung@example.com	2026-12-24 18:10:59.584551
2	Nguyễn Văn Nam	nam@example.com	2026-12-24 18:10:59.584551
3	Nguyễn Thị Huệ	hue@example.com	2026-12-24 18:10:59.584551
\.


--
-- TOC entry 5060 (class 0 OID 16405)
-- Dependencies: 228
-- Data for Name: projects; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.projects (project_id, project_name, description, owner_id, created_at) FROM stdin;
1	Xây dựng Website	Dự án phát triển website	1	2026-12-24 19:23:47.952215
2	Quản lý nhân sự	Hệ thống quản lý nhân viên	2	2026-12-24 19:23:47.952215
\.


--
-- TOC entry 5061 (class 0 OID 16422)
-- Dependencies: 229
-- Data for Name: project_members; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.project_members (project_id, user_id, joined_at) FROM stdin;
1	1	2026-12-24 19:31:06.402591
1	2	2026-12-24 19:31:06.402591
1	3	2026-12-24 19:31:06.402591
2	2	2026-12-24 19:31:06.402591
2	3	2026-12-24 19:31:06.402591
\.


--
-- TOC entry 5063 (class 0 OID 16441)
-- Dependencies: 231
-- Data for Name: tasks; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tasks (task_id, project_id, task_name, description, created_by, assigned_to, status, priority, start_date, due_date, created_at, parent_task_id) FROM stdin;
1	1	Tạo trang đăng nhập	Thiết kế chức năng đăng nhập website	1	2	IN_PROGRESS	HIGH	2026-12-24	2026-12-28	2026-12-24 19:52:06.063941	\N
3	2	Thiết kế bảng nhân viên	Thiết kế cơ sở dữ liệu nhân sự	2	3	TODO	HIGH	2026-12-24	2026-12-30	2026-12-24 19:52:06.063941	\N
2	1	Kiểm tra đăng nhập	Kiểm thử chức năng đăng nhập	2	3	IN_PROGRESS	MEDIUM	2026-12-28	2026-12-30	2026-12-24 19:52:06.063941	1
\.


--
-- TOC entry 5066 (class 0 OID 16512)
-- Dependencies: 234
-- Data for Name: task_dependencies; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.task_dependencies (project_id, task_id, depends_on_task_id) FROM stdin;
1	2	1
\.


--
-- TOC entry 5065 (class 0 OID 16478)
-- Dependencies: 233
-- Data for Name: task_reports; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.task_reports (report_id, task_id, reported_by, report_content, progress, reported_at) FROM stdin;
1	2	3	Đã kiểm tra chức năng đăng nhập, đang tiếp tục kiểm tra lỗi.	50	2026-12-24 19:55:08.818108
\.


--
-- TOC entry 5072 (class 0 OID 0)
-- Dependencies: 227
-- Name: projects_project_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.projects_project_id_seq', 2, true);


--
-- TOC entry 5073 (class 0 OID 0)
-- Dependencies: 232
-- Name: task_reports_report_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.task_reports_report_id_seq', 1, true);


--
-- TOC entry 5074 (class 0 OID 0)
-- Dependencies: 230
-- Name: tasks_task_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tasks_task_id_seq', 3, true);


--
-- TOC entry 5075 (class 0 OID 0)
-- Dependencies: 225
-- Name: users_user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_user_id_seq', 3, true);


-- Completed on 2026-12-24 20:38:05

--
-- PostgreSQL database dump complete
--

\unrestrict rp9KbaDDGpHTTHMItUXVMXJz64Oq8ItAy4CGHGm4vc6GcoFyYP68hFJkTxXq6vP

