-- BUOI 01 - THUC TAP
-- HE THONG QUAN LY DU AN VA CONG VIEC

-- 1. Danh sach nguoi dung
SELECT * FROM users;

-- 2. Danh sach du an
SELECT * FROM projects;

-- 3. Danh sach thanh vien du an
SELECT * FROM project_members;

-- 4. Danh sach nhiem vu
SELECT * FROM tasks;

-- 5. Bao cao cong viec
SELECT * FROM task_reports;

-- 6. Quan he phu thuoc nhiem vu
SELECT * FROM task_dependencies;

-- 7. Danh sach nhiem vu cua Hue
SELECT *
FROM tasks
WHERE assigned_to = 3;

-- 8. Nhiem vu dang thuc hien
SELECT *
FROM tasks
WHERE status = 'IN_PROGRESS';

-- 9. Nhiem vu da hoan thanh
SELECT *
FROM tasks
WHERE status = 'DONE';

-- 10. Thong ke theo trang thai
SELECT status, COUNT(*) AS total
FROM tasks
GROUP BY status;