-- Update agency name to CornerStone and add realistic images

-- Update hero section with CornerStone branding and hero image
UPDATE public.content_sections 
SET 
  title = 'Design That Drives Results',
  subtitle = 'CornerStone - Your Digital Foundation',
  description = 'We craft exceptional digital experiences that transform businesses and engage audiences. From strategy to execution, we deliver solutions that matter.',
  image_url = '/images/hero-design-agency.jpg'
WHERE section_key = 'hero';

-- Update about section with agency info
UPDATE public.content_sections 
SET 
  title = 'About CornerStone',
  subtitle = 'Building Digital Foundations',
  description = 'With over a decade of experience, CornerStone combines creativity with technology to build memorable digital experiences that drive real business results. We are your trusted partner in digital transformation.',
  image_url = '/images/about-agency-office.jpg'
WHERE section_key = 'about';

-- Update CTA section
UPDATE public.content_sections 
SET 
  title = 'Ready to Transform Your Digital Presence?',
  subtitle = 'Let''s Build Something Amazing Together',
  description = 'Get in touch with the CornerStone team to discuss your project and discover how we can help you achieve your goals.'
WHERE section_key = 'cta';

-- Add images to services
UPDATE public.services SET image_url = '/images/brand-strategy-service.jpg' WHERE title = 'Brand Strategy';
UPDATE public.services SET image_url = '/images/web-development-service.jpg' WHERE title = 'Web Development';
UPDATE public.services SET image_url = '/images/ux-ui-design-service.jpg' WHERE title = 'UX/UI Design';
UPDATE public.services SET image_url = '/images/digital-marketing-service.jpg' WHERE title = 'Digital Marketing';

-- Add images to portfolio items
UPDATE public.portfolio_items SET image_url = '/images/portfolio-ecommerce.jpg' WHERE title = 'E-Commerce Platform Redesign';
UPDATE public.portfolio_items SET image_url = '/images/portfolio-branding.jpg' WHERE title = 'Corporate Brand Identity';
UPDATE public.portfolio_items SET image_url = '/images/portfolio-mobile-banking.jpg' WHERE title = 'Mobile Banking App';

-- Clear existing testimonials and add CornerStone team members
DELETE FROM public.testimonials;

-- Add CornerStone team members with avatars
INSERT INTO public.testimonials (client_name, client_role, client_company, content, rating, image_url, display_order) VALUES
('Chris Shan D''Rozario', 'Creative Director', 'CornerStone', 'Leading our creative vision and ensuring every project reflects excellence in design and innovation. I believe in creating experiences that truly resonate with audiences.', 5, '/images/team-chris.jpg', 1),
('Dennis Paul', 'Chief Technical Lead', 'CornerStone', 'Driving technical excellence and architectural decisions that power scalable, robust solutions. Technology is our foundation for building the future.', 5, '/images/team-dennis.jpg', 2),
('Georgin Gently', 'Full-stack Expert', 'CornerStone', 'Bridging design and development to create seamless, performant applications. I thrive on solving complex challenges with elegant code.', 5, '/images/team-georgin.jpg', 3),
('Dinanath', 'Business Development', 'CornerStone', 'Connecting with clients and understanding their needs to deliver solutions that drive real business growth. Building lasting partnerships is my passion.', 5, '/images/team-dinanath.jpg', 4);
