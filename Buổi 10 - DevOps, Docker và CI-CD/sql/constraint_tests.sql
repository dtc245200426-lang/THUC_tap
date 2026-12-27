BEGIN;

DO $$
DECLARE
    user1 UUID := gen_random_uuid();
    user2 UUID := gen_random_uuid();
    user3 UUID := gen_random_uuid();
    project1 UUID := gen_random_uuid();
    project2 UUID := gen_random_uuid();
    task1 UUID := gen_random_uuid();
BEGIN

    INSERT INTO users (id, email, password_hash, full_name)
    VALUES
        (
            user1,
            user1::text || '@example.test',
            'test-only',
            'Test Owner'
        ),
        (
            user2,
            user2::text || '@example.test',
            'test-only',
            'Test Member'
        ),
        (
            user3,
            user3::text || '@example.test',
            'test-only',
            'Test External User'
        );

    RAISE NOTICE 'TC01 PASS - Create valid users';

    BEGIN
        INSERT INTO users (email, password_hash, full_name)
        VALUES (
            user1::text || '@example.test',
            'test-only',
            'Duplicate User'
        );

        RAISE EXCEPTION 'TC02 FAIL - Duplicate email accepted';

    EXCEPTION WHEN unique_violation THEN
        RAISE NOTICE 'TC02 PASS - Reject duplicate email';
    END;

    INSERT INTO projects (id, name, created_by)
    VALUES
        (project1, 'Test Project 1', user1),
        (project2, 'Test Project 2', user3);

    INSERT INTO project_members (project_id, user_id, role)
    VALUES
        (project1, user1, 'OWNER'),
        (project2, user3, 'OWNER');

    BEGIN
        INSERT INTO project_members
            (project_id, user_id, role)
        VALUES (project1, user2, 'OWNER');

        RAISE EXCEPTION 'TC03 FAIL - Multiple owners accepted';

    EXCEPTION WHEN unique_violation THEN
        RAISE NOTICE 'TC03 PASS - Reject multiple owners';
    END;

    INSERT INTO project_members (project_id, user_id, role)
    VALUES (project1, user2, 'MEMBER');

    BEGIN
        INSERT INTO project_members
            (project_id, user_id, role)
        VALUES (project1, user2, 'MEMBER');

        RAISE EXCEPTION 'TC04 FAIL - Duplicate member accepted';

    EXCEPTION WHEN unique_violation THEN
        RAISE NOTICE 'TC04 PASS - Reject duplicate member';
    END;

    INSERT INTO tasks (
        id, project_id, title, assignee_id, created_by
    )
    VALUES (
        task1, project1, 'Valid Task', user2, user1
    );

    RAISE NOTICE 'TC05 PASS - Assign task to project member';

    BEGIN
        INSERT INTO tasks (
            project_id, title, assignee_id, created_by
        )
        VALUES (
            project1, 'Invalid Task', user3, user1
        );

        RAISE EXCEPTION 'TC06 FAIL - External assignee accepted';

    EXCEPTION WHEN foreign_key_violation THEN
        RAISE NOTICE 'TC06 PASS - Reject external assignee';
    END;

    BEGIN
        INSERT INTO tasks (
            project_id, title, status, created_by
        )
        VALUES (
            project1, 'Invalid Status', 'INVALID', user1
        );

        RAISE EXCEPTION 'TC07 FAIL - Invalid status accepted';

    EXCEPTION WHEN invalid_text_representation THEN
        RAISE NOTICE 'TC07 PASS - Reject invalid task status';
    END;

    BEGIN
        UPDATE tasks
        SET version = -1
        WHERE id = task1;

        RAISE EXCEPTION 'TC08 FAIL - Negative version accepted';

    EXCEPTION WHEN check_violation THEN
        RAISE NOTICE 'TC08 PASS - Reject negative version';
    END;

    INSERT INTO activity_logs (
        task_id, actor_id, action, old_status, new_status
    )
    VALUES (
        task1, user1, 'STATUS_CHANGED', 'TODO', 'IN_PROGRESS'
    );

    RAISE NOTICE 'TC09 PASS - Create valid activity log';

    BEGIN
        INSERT INTO activity_logs (
            task_id, actor_id, action, old_status, new_status
        )
        VALUES (
            task1, user1, 'STATUS_CHANGED', 'TODO', 'TODO'
        );

        RAISE EXCEPTION 'TC10 FAIL - Invalid activity accepted';

    EXCEPTION WHEN check_violation THEN
        RAISE NOTICE 'TC10 PASS - Reject invalid status change';
    END;

    RAISE NOTICE 'ALL 10 DATABASE CONSTRAINT TESTS PASSED';

END $$;

ROLLBACK;
