-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  progress INTEGER DEFAULT 0,
  icon_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Seed with initial data
INSERT INTO courses (title, progress, icon_name)
VALUES 
  ('Advanced Quantum Mechanics', 65, 'Zap'),
  ('Neural Network Architectures', 42, 'Cpu'),
  ('Spatio-Temporal Logic', 88, 'Blocks'),
  ('Bio-Mimetic Engineering', 12, 'Dna');
