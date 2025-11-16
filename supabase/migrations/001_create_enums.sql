-- Create enums
CREATE TYPE user_role AS ENUM ('jobseeker', 'company');
CREATE TYPE job_type AS ENUM ('on-site', 'remote', 'hybrid');
CREATE TYPE employment_type AS ENUM ('full-time', 'part-time', 'internship');
CREATE TYPE job_status AS ENUM ('active', 'closed', 'draft');
CREATE TYPE application_status AS ENUM ('applied', 'viewed', 'shortlisted', 'interview', 'rejected');

