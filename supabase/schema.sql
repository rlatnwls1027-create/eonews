-- =========================================
-- 어뉴스 (eonews) 스키마
-- =========================================

CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  content_lv1 TEXT,
  content_lv2 TEXT,
  content_lv3 TEXT,
  content_lv4 TEXT,
  content_lv5 TEXT,
  subject_tags TEXT[] DEFAULT '{}',
  grade_level INTEGER DEFAULT 3,
  emoji TEXT DEFAULT '📰',
  read_time INTEGER DEFAULT 5,
  published_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quiz_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  type TEXT CHECK (type IN ('vocab', '5w1h', 'curriculum')) NOT NULL,
  question TEXT NOT NULL,
  options JSONB DEFAULT '[]',
  answer INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  level_used INTEGER DEFAULT 3,
  score INTEGER DEFAULT 0,
  completed_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id UUID NOT NULL,
  name TEXT NOT NULL,
  student_ids UUID[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID REFERENCES classes(id) ON DELETE CASCADE,
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;

-- Public read for articles and quiz_items
CREATE POLICY "Articles are viewable by everyone" ON articles FOR SELECT USING (true);
CREATE POLICY "Quiz items are viewable by everyone" ON quiz_items FOR SELECT USING (true);
CREATE POLICY "Users can view own progress" ON user_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own progress" ON user_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Teachers can view own classes" ON classes FOR SELECT USING (auth.uid() = teacher_id);
CREATE POLICY "Teachers can manage own classes" ON classes FOR ALL USING (auth.uid() = teacher_id);
CREATE POLICY "Teachers can manage assignments" ON assignments FOR ALL USING (
  EXISTS (SELECT 1 FROM classes WHERE classes.id = assignments.class_id AND classes.teacher_id = auth.uid())
);


-- =========================================
-- 모두의 수학 (modumath) 스키마
-- =========================================

CREATE TABLE IF NOT EXISTS materials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL,
  type TEXT NOT NULL,
  grade TEXT NOT NULL,
  unit TEXT NOT NULL,
  content_json JSONB DEFAULT '{}',
  download_count INTEGER DEFAULT 0,
  fork_count INTEGER DEFAULT 0,
  forked_from UUID REFERENCES materials(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ai_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  prompt TEXT NOT NULL,
  result_json JSONB DEFAULT '{}',
  ethics_passed BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS community_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  material_id UUID REFERENCES materials(id) ON DELETE SET NULL,
  author_id UUID NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  likes INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS community_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES community_posts(id) ON DELETE CASCADE,
  author_id UUID NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS teacher_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id UUID NOT NULL,
  student_id UUID NOT NULL,
  week DATE NOT NULL,
  session_count INTEGER DEFAULT 0,
  ethics_rate NUMERIC(5,2) DEFAULT 100.00,
  materials_created INTEGER DEFAULT 0,
  shared_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security
ALTER TABLE materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE teacher_reports ENABLE ROW LEVEL SECURITY;

-- Public read for materials and community
CREATE POLICY "Materials are viewable by everyone" ON materials FOR SELECT USING (true);
CREATE POLICY "Users can create materials" ON materials FOR INSERT WITH CHECK (auth.uid() = creator_id);
CREATE POLICY "Users can update own materials" ON materials FOR UPDATE USING (auth.uid() = creator_id);
CREATE POLICY "Sessions are private" ON ai_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create sessions" ON ai_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Posts are viewable by everyone" ON community_posts FOR SELECT USING (true);
CREATE POLICY "Users can create posts" ON community_posts FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Comments are viewable by everyone" ON community_comments FOR SELECT USING (true);
CREATE POLICY "Users can create comments" ON community_comments FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Teachers can view own reports" ON teacher_reports FOR SELECT USING (auth.uid() = teacher_id);
