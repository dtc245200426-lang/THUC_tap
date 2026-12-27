CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX idx_refresh_tokens_user
ON refresh_tokens(user_id);

CREATE INDEX idx_refresh_tokens_expires
ON refresh_tokens(expires_at);

CREATE INDEX idx_projects_created_by
ON projects(created_by);

CREATE INDEX idx_project_members_user
ON project_members(user_id, project_id);

CREATE UNIQUE INDEX uq_project_owner
ON project_members(project_id)
WHERE role = 'OWNER';

CREATE INDEX idx_tasks_project_created
ON tasks(project_id, created_at DESC, id DESC);

CREATE INDEX idx_tasks_project_status
ON tasks(project_id, status, created_at DESC);

CREATE INDEX idx_tasks_project_assignee
ON tasks(project_id, assignee_id, created_at DESC);

CREATE INDEX idx_tasks_project_due
ON tasks(project_id, due_at);

CREATE INDEX idx_tasks_created_by
ON tasks(created_by);

CREATE INDEX idx_tasks_title_search
ON tasks USING GIN (title gin_trgm_ops);

CREATE INDEX idx_tasks_description_search
ON tasks USING GIN (description gin_trgm_ops);

CREATE INDEX idx_activity_logs_task
ON activity_logs(task_id, created_at DESC, id DESC);

CREATE INDEX idx_activity_logs_actor
ON activity_logs(actor_id);

CREATE INDEX idx_outbox_task
ON notification_outbox(task_id);

CREATE INDEX idx_outbox_pending
ON notification_outbox(next_attempt_at, created_at)
WHERE published_at IS NULL;
