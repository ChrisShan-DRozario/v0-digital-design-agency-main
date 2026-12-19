-- Update hero section with CornerStone branding
UPDATE public.content_sections
SET 
  title = 'CornerStone',
  subtitle = 'Building Digital Excellence',
  description = 'We transform bold ideas into stunning digital experiences that captivate audiences and drive results.',
  image_url = '/images/hero-design-agency.jpg',
  updated_at = NOW()
WHERE section_key = 'hero';

-- Update about section with CornerStone branding
UPDATE public.content_sections
SET 
  title = 'About CornerStone',
  subtitle = 'Your Partner in Digital Innovation',
  description = 'At CornerStone, we are passionate about creating exceptional digital experiences. With years of expertise in design and development, we help businesses establish a powerful online presence that resonates with their audience.',
  image_url = '/images/about-agency-office.jpg',
  updated_at = NOW()
WHERE section_key = 'about';

-- Update services with images
UPDATE public.services
SET image_url = '/images/brand-strategy-service.jpg', updated_at = NOW()
WHERE title = 'Brand Strategy';

UPDATE public.services
SET image_url = '/images/web-development-service.jpg', updated_at = NOW()
WHERE title = 'Web Development';

UPDATE public.services
SET image_url = '/images/ux-ui-design-service.jpg', updated_at = NOW()
WHERE title = 'UX/UI Design';

UPDATE public.services
SET image_url = '/images/digital-marketing-service.jpg', updated_at = NOW()
WHERE title = 'Digital Marketing';

-- Update portfolio items with images
UPDATE public.portfolio_items
SET 
  image_url = '/images/portfolio-ecommerce.jpg',
  updated_at = NOW()
WHERE title = 'E-Commerce Platform';

UPDATE public.portfolio_items
SET 
  image_url = '/images/portfolio-branding.jpg',
  updated_at = NOW()
WHERE title = 'Brand Identity';

UPDATE public.portfolio_items
SET 
  image_url = '/images/portfolio-mobile-banking.jpg',
  updated_at = NOW()
WHERE title = 'Mobile Banking App';

-- Clear existing testimonials and add team members
DELETE FROM public.testimonials;

-- Add team members (using testimonials table structure)
INSERT INTO public.testimonials (client_name, client_role, client_company, content, avatar_url, rating, display_order, is_active)
VALUES
  (
    'Chris Shan D''Rozario',
    'Creative Director',
    'CornerStone',
    'Leading creative vision and strategic design initiatives, Chris brings innovative solutions that push the boundaries of digital design.',
    '/images/team-chris.jpg',
    5,
    1,
    true
  ),
  (
    'Dennis Paul',
    'Chief Technical Lead',
    'CornerStone',
    'With deep technical expertise, Dennis architects robust solutions and leads our development team to deliver scalable, high-performance applications.',
    '/images/team-dennis.jpg',
    5,
    2,
    true
  ),
  (
    'Georgin Gently',
    'Full-stack Expert',
    'CornerStone',
    'Georgin excels at bridging frontend elegance with backend power, creating seamless full-stack solutions that delight users.',
    '/images/team-georgin.jpg',
    5,
    3,
    true
  ),
  (
    'Dinanath',
    'Business Development',
    'CornerStone',
    'Dinanath drives strategic partnerships and business growth, connecting our technical excellence with client success stories.',
    '/images/team-dinanath.jpg',
    5,
    4,
    true
  );

-- Update the testimonials section to be "Meet Our Team"
UPDATE public.content_sections
SET 
  title = 'Meet Our Team',
  subtitle = 'The Minds Behind CornerStone',
  description = 'Our talented team brings together creativity, technical expertise, and business acumen to deliver exceptional results for our clients.',
  updated_at = NOW()
WHERE section_key = 'testimonials';
