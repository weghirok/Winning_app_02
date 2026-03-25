create table projects (
  id uuid primary key,
  project_code varchar(50) not null,
  project_name varchar(200) not null,
  customer_name varchar(200) not null,
  project_manager_name varchar(100) not null,
  project_summary text,
  project_purpose text,
  start_month char(7) not null,
  end_month char(7) not null,
  status_code varchar(10) not null,
  created_at timestamp not null default current_timestamp,
  updated_at timestamp not null default current_timestamp
);

create table staff_master (
  id uuid primary key,
  staff_name varchar(100) not null,
  level_code varchar(10) not null,
  is_active boolean not null default true,
  created_at timestamp not null default current_timestamp,
  updated_at timestamp not null default current_timestamp
);

create table level_rate_master (
  id uuid primary key,
  level_code varchar(10) not null,
  hourly_rate integer not null,
  effective_from date,
  effective_to date
);

create table milestone_plans (
  id uuid primary key,
  project_id uuid not null references projects(id),
  milestone_code varchar(20) not null,
  milestone_date date not null,
  deliverable varchar(200),
  acceptance_condition text,
  note text
);

create table sales_plans (
  id uuid primary key,
  project_id uuid not null references projects(id),
  sales_type_code varchar(20) not null,
  planned_month char(7) not null,
  amount integer not null,
  note text
);

create table monthly_staff_hours (
  id uuid primary key,
  project_id uuid not null references projects(id),
  staff_id uuid not null references staff_master(id),
  work_category_code varchar(20) not null,
  target_month char(7) not null,
  hours integer not null,
  note text
);

create table monthly_dispatch_costs (
  id uuid primary key,
  project_id uuid not null references projects(id),
  vendor_name varchar(200) not null,
  work_category_code varchar(20) not null,
  target_month char(7) not null,
  monthly_amount integer not null,
  note text
);

create table spot_outsource_costs (
  id uuid primary key,
  project_id uuid not null references projects(id),
  vendor_name varchar(200) not null,
  work_category_code varchar(20) not null,
  description text,
  target_month char(7) not null,
  amount integer not null,
  note text
);

create table other_costs (
  id uuid primary key,
  project_id uuid not null references projects(id),
  cost_category_code varchar(20) not null,
  description text,
  target_month char(7) not null,
  amount integer not null,
  note text
);
