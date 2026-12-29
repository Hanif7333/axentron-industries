exports.handleContactForm = (req, res) => {
  const { name, email, service, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide all required fields (name, email, message).'
    });
  }

  // Log incoming inquiries (can be linked to database or SMTP mailer)
  console.log('--- New Project Inquiry Received ---');
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Service: ${service || 'General Inquiry'}`);
  console.log(`Message: ${message}`);

  return res.status(200).json({
    success: true,
    message: 'Thank you for reaching out! Our engineering team will get back to you shortly.'
  });
};