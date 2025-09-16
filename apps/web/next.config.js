module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['your-image-domain.com'], // Replace with your image domains
  },
  env: {
    API_URL: process.env.API_URL, // Add your API URL here
  },
};