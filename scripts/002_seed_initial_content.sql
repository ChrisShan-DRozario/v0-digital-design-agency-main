-- Seed initial content sections
INSERT INTO public.content_sections (section_key, title, subtitle, description, display_order) VALUES
('hero', 'Design That Drives Results', 'Transform Your Digital Presence', 'We craft exceptional digital experiences that transform businesses and engage audiences. From strategy to execution, we deliver solutions that matter.', 1),
('about', 'About Our Agency', 'We are digital innovators', 'With over a decade of experience, we combine creativity with technology to build memorable digital experiences that drive real business results.', 2),
('cta', 'Ready to Transform Your Digital Presence?', 'Let''s Build Something Amazing Together', 'Get in touch with our team to discuss your project and discover how we can help you achieve your goals.', 3)
ON CONFLICT (section_key) DO NOTHING;

-- Seed initial services
INSERT INTO public.services (title, description, icon, features, display_order) VALUES
('Brand Strategy', 'Build a powerful brand identity that resonates with your audience and stands out in the market.', 'Palette', ARRAY['Brand Identity Design', 'Visual Identity Systems', 'Brand Guidelines', 'Market Research'], 1),
('Web Development', 'Create fast, responsive, and scalable web applications using modern technologies and best practices.', 'Code', ARRAY['Custom Web Applications', 'E-commerce Solutions', 'Progressive Web Apps', 'API Development'], 2),
('UX/UI Design', 'Design intuitive and beautiful user interfaces that provide exceptional user experiences.', 'Paintbrush', ARRAY['User Research', 'Wireframing & Prototyping', 'Visual Design', 'Usability Testing'], 3),
('Digital Marketing', 'Grow your online presence and reach your target audience through strategic digital marketing.', 'TrendingUp', ARRAY['SEO Optimization', 'Content Strategy', 'Social Media Marketing', 'Analytics & Reporting'], 4)
ON CONFLICT DO NOTHING;

-- Seed initial portfolio items
INSERT INTO public.portfolio_items (title, description, category, tags, display_order) VALUES
('E-Commerce Platform Redesign', 'Complete redesign and development of a modern e-commerce platform with enhanced UX and conversion optimization.', 'Web Development', ARRAY['E-commerce', 'React', 'Node.js'], 1),
('Corporate Brand Identity', 'Comprehensive brand identity system for a leading tech company, including logo, guidelines, and collateral.', 'Branding', ARRAY['Branding', 'Design System', 'Visual Identity'], 2),
('Mobile Banking App', 'Intuitive mobile banking application with focus on security, accessibility, and user experience.', 'Mobile Design', ARRAY['Mobile', 'Fintech', 'UX Design'], 3)
ON CONFLICT DO NOTHING;

-- Seed initial testimonials
INSERT INTO public.testimonials (client_name, client_role, client_company, content, rating, display_order) VALUES
('Sarah Johnson', 'CEO', 'TechStart Inc.', 'Working with this agency transformed our digital presence. Their attention to detail and strategic approach delivered results beyond our expectations.', 5, 1),
('Michael Chen', 'Product Manager', 'InnovateCo', 'The team''s expertise in UX design and development helped us launch our product successfully. Highly recommended!', 5, 2),
('Emily Rodriguez', 'Marketing Director', 'GrowthLabs', 'Professional, creative, and results-driven. They understood our vision and brought it to life perfectly.', 5, 3)
ON CONFLICT DO NOTHING;
