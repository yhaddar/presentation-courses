-- PostgreSQL content database for the instructor-led course presentation platform.
-- Stores course content and dataset provenance, not student personal data.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  language TEXT NOT NULL DEFAULT 'fr',
  duration_months SMALLINT NOT NULL DEFAULT 3 CHECK (duration_months = 3),
  weekly_sessions SMALLINT NOT NULL DEFAULT 1 CHECK (weekly_sessions = 1),
  total_sessions SMALLINT NOT NULL DEFAULT 12 CHECK (total_sessions = 12),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'published', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  position SMALLINT NOT NULL CHECK (position > 0),
  UNIQUE (course_id, slug),
  UNIQUE (course_id, position)
);

CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  session_number SMALLINT NOT NULL CHECK (session_number BETWEEN 1 AND 12),
  title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  learning_objectives JSONB NOT NULL DEFAULT '[]'::jsonb,
  prerequisites JSONB NOT NULL DEFAULT '[]'::jsonb,
  instructor_outcomes JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'ready', 'published')),
  UNIQUE (module_id, session_number)
);

CREATE TABLE IF NOT EXISTS lesson_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  section_type TEXT NOT NULL CHECK (section_type IN (
    'introduction', 'objectives', 'explanation', 'visual_example',
    'demonstration', 'guided_practice', 'exercise', 'correction',
    'case_study', 'recap', 'discussion'
  )),
  title TEXT NOT NULL,
  position SMALLINT NOT NULL CHECK (position > 0),
  instructor_only BOOLEAN NOT NULL DEFAULT false,
  UNIQUE (session_id, position)
);

CREATE TABLE IF NOT EXISTS content_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id UUID NOT NULL REFERENCES lesson_sections(id) ON DELETE CASCADE,
  block_type TEXT NOT NULL CHECK (block_type IN (
    'rich_text', 'bullet_list', 'numbered_steps', 'table', 'image',
    'diagram', 'code', 'formula', 'callout', 'video', 'file_embed',
    'question', 'expected_output'
  )),
  title TEXT,
  body JSONB NOT NULL,
  position SMALLINT NOT NULL CHECK (position > 0),
  instructor_only BOOLEAN NOT NULL DEFAULT false,
  UNIQUE (section_id, position)
);

CREATE TABLE IF NOT EXISTS datasets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  publisher TEXT NOT NULL,
  canonical_url TEXT NOT NULL,
  doi TEXT,
  licence_name TEXT,
  licence_url TEXT,
  attribution_text TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  geography TEXT,
  coverage_start DATE,
  coverage_end DATE,
  update_frequency TEXT,
  format TEXT,
  source_metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  verification_status TEXT NOT NULL DEFAULT 'needs_review'
    CHECK (verification_status IN ('needs_review', 'verified', 'restricted', 'retired')),
  last_verified_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS dataset_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dataset_id UUID NOT NULL REFERENCES datasets(id) ON DELETE CASCADE,
  resource_name TEXT NOT NULL,
  source_resource_url TEXT NOT NULL,
  downloaded_at TIMESTAMPTZ,
  source_updated_at TIMESTAMPTZ,
  file_format TEXT NOT NULL,
  row_count BIGINT CHECK (row_count IS NULL OR row_count >= 0),
  column_count INTEGER CHECK (column_count IS NULL OR column_count >= 0),
  checksum_sha256 TEXT,
  storage_uri TEXT,
  transformation_notes TEXT NOT NULL DEFAULT '',
  is_original BOOLEAN NOT NULL DEFAULT true,
  UNIQUE (dataset_id, resource_name, checksum_sha256)
);

CREATE TABLE IF NOT EXISTS session_datasets (
  session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  dataset_id UUID NOT NULL REFERENCES datasets(id) ON DELETE RESTRICT,
  dataset_version_id UUID REFERENCES dataset_versions(id) ON DELETE SET NULL,
  purpose TEXT NOT NULL DEFAULT 'demonstration',
  notes TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (session_id, dataset_id, purpose)
);

CREATE TABLE IF NOT EXISTS resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  resource_type TEXT NOT NULL CHECK (resource_type IN (
    'dataset', 'workbook', 'document', 'presentation', 'notebook',
    'sql_script', 'image', 'video', 'reference'
  )),
  uri TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  licence_note TEXT NOT NULL DEFAULT '',
  position SMALLINT NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  difficulty TEXT NOT NULL DEFAULT 'intermediate'
    CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  scenario TEXT NOT NULL,
  instructions JSONB NOT NULL DEFAULT '[]'::jsonb,
  expected_deliverable TEXT NOT NULL DEFAULT '',
  dataset_id UUID REFERENCES datasets(id) ON DELETE SET NULL,
  position SMALLINT NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS exercise_solutions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exercise_id UUID NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  solution_content JSONB NOT NULL,
  explanation JSONB NOT NULL DEFAULT '[]'::jsonb,
  common_mistakes JSONB NOT NULL DEFAULT '[]'::jsonb,
  instructor_only BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS instructor_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  notes JSONB NOT NULL,
  position SMALLINT NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS content_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  version_number INTEGER NOT NULL CHECK (version_number > 0),
  snapshot JSONB NOT NULL,
  change_summary TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (entity_type, entity_id, version_number)
);

CREATE INDEX IF NOT EXISTS idx_modules_course_position ON modules(course_id, position);
CREATE INDEX IF NOT EXISTS idx_sessions_module_number ON sessions(module_id, session_number);
CREATE INDEX IF NOT EXISTS idx_sections_session_position ON lesson_sections(session_id, position);
CREATE INDEX IF NOT EXISTS idx_blocks_section_position ON content_blocks(section_id, position);
CREATE INDEX IF NOT EXISTS idx_dataset_versions_dataset ON dataset_versions(dataset_id);
CREATE INDEX IF NOT EXISTS idx_exercises_session_position ON exercises(session_id, position);

-- Seed the two course records only after the final 12-session curricula
-- and module/session mapping have passed instructor review.
