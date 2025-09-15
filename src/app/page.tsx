'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Calendar, Heart, Star, MapPin, Phone, Mail, Users, Camera, Gift, Sparkles, Filter, CalendarDays } from 'lucide-react'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [activeFilter, setActiveFilter] = useState('all')
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [bookingData, setBookingData] = useState({
    selectedPackage: '',
    weddingDate: '',
    guestCount: '',
    budget: '',
    specialRequests: ''
  })

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleBookingInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    })
  }

  const openBookingModal = (packageName: string) => {
    setBookingData({
      ...bookingData,
      selectedPackage: packageName
    })
    setShowBookingModal(true)
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Booking submitted:', bookingData)
    alert(`Terima kasih! Booking Anda untuk paket ${bookingData.selectedPackage} telah diterima. Kami akan menghubungi Anda segera.`)
    setShowBookingModal(false)
    setBookingData({
      selectedPackage: '',
      weddingDate: '',
      guestCount: '',
      budget: '',
      specialRequests: ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Terima kasih! Kami akan segera menghubungi Anda.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const services = [
    {
      title: "Pernikahan Tradisional",
      description: "Paket lengkap pernikahan adat dengan sentuhan budaya yang autentik",
      icon: <Heart className="w-8 h-8 text-[#FFD700]" />,
      features: ["Dekorasi adat", "Pakaian tradisional", "Upacara lengkap", "Fotografer profesional"]
    },
    {
      title: "Pernikahan Modern",
      description: "Konsep pernikahan kontemporer dengan desain minimalis dan elegan",
      icon: <Sparkles className="w-8 h-8 text-[#B8860B]" />,
      features: ["Dekorasi modern", "Lighting artistik", "Entertainment", "VIP treatment"]
    },
    {
      title: "Pernikahan Outdoor",
      description: "Pernikahan outdoor dengan pemandangan alam yang memukau",
      icon: <MapPin className="w-8 h-8 text-[#FFD700]" />,
      features: ["Lokasi eksklusif", "Tenda dekorasi", "Sound system", "Catering premium"]
    },
    {
      title: "Pernikahan Intim",
      description: "Pernikahan kecil dan intim untuk momen yang lebih personal",
      icon: <Users className="w-8 h-8 text-[#B8860B]" />,
      features: ["Guest list terbatas", "Dekorasi personal", "Dokumentasi eksklusif", "Catering fine dining"]
    }
  ]

  const galleryItems = [
    {
      id: 1,
      title: "Pernikahan Tradisional Jawa",
      category: "traditional",
      image: "/api/placeholder/400/300"
    },
    {
      id: 2,
      title: "Pernikahan Modern Minimalis",
      category: "modern",
      image: "/api/placeholder/400/300"
    },
    {
      id: 3,
      title: "Garden Wedding",
      category: "outdoor",
      image: "/api/placeholder/400/300"
    },
    {
      id: 4,
      title: "Intimate Wedding",
      category: "intimate",
      image: "/api/placeholder/400/300"
    },
    {
      id: 5,
      title: "Pernikahan Adat Bali",
      category: "traditional",
      image: "/api/placeholder/400/300"
    },
    {
      id: 6,
      title: "Luxury Wedding",
      category: "modern",
      image: "/api/placeholder/400/300"
    },
    {
      id: 7,
      title: "Beach Wedding",
      category: "outdoor",
      image: "/api/placeholder/400/300"
    },
    {
      id: 8,
      title: "Private Wedding",
      category: "intimate",
      image: "/api/placeholder/400/300"
    }
  ]

  const filteredGallery = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter)

  const teamMembers = [
    {
      name: "Sarah Wijaya",
      role: "Founder & CEO",
      bio: "Berpengalaman 15 tahun di industri wedding dan event planning",
      expertise: ["Wedding Planning", "Event Design", "Vendor Management"],
      image: "/api/placeholder/300/300"
    },
    {
      name: "Budi Santoso",
      role: "Creative Director",
      bio: "Spesialis dalam konsep pernikahan modern dan dekorasi artistik",
      expertise: ["Creative Design", "Theme Development", "Visual Styling"],
      image: "/api/placeholder/300/300"
    },
    {
      name: "Maya Putri",
      role: "Wedding Planner",
      bio: "Ahli dalam perencanaan detail dan koordinasi vendor",
      expertise: ["Project Management", "Vendor Coordination", "Budget Planning"],
      image: "/api/placeholder/300/300"
    },
    {
      name: "Rizky Pratama",
      role: "Photography Director",
      bio: "Profesional fotografer dengan pengalaman 10+ tahun",
      expertise: ["Wedding Photography", "Videography", "Photo Editing"],
      image: "/api/placeholder/300/300"
    }
  ]

  const testimonials = [
    {
      name: "Budi & Siti",
      role: "Pengantin",
      content: "Duta Wedding membuat hari pernikahan kami menjadi tak terlupakan. Semua detail diperhatikan dengan sempurna!",
      rating: 5
    },
    {
      name: "Ahmad & Maya",
      role: "Pengantin",
      content: "Profesional, kreatif, dan sangat membantu. Kami merekomendasikan Duta Wedding untuk semua calon pengantin.",
      rating: 5
    },
    {
      name: "Riko & Dina",
      role: "Pengantin",
      content: "Konsep pernikahan outdoor kami diwujudkan dengan sangat indah. Terima kasih Duta Wedding!",
      rating: 5
    }
  ]

  const packages = [
    {
      name: "Silver Package",
      price: "Rp 25.000.000",
      features: ["Dekorasi standar", "Catering 200 pax", "Fotografer", "Makeup artist", "MC"]
    },
    {
      name: "Gold Package",
      price: "Rp 45.000.000",
      features: ["Dekorasi premium", "Catering 300 pax", "2 Fotografer", "Videografer", "Makeup artist", "MC", "Entertainment"]
    },
    {
      name: "Platinum Package",
      price: "Rp 75.000.000",
      features: ["Dekorasi luxury", "Catering 500 pax", "3 Fotografer", "2 Videografer", "Makeup artist", "MC", "Entertainment", "Venue exclusive", "Honeymoon package"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E1] via-white to-[#FFF8E1]">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-2"
            >
              <Heart className="w-8 h-8 text-[#FFD700]" />
              <span className="text-2xl font-bold text-[#2C2C2C]">Duta Wedding</span>
            </motion.div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'portfolio', 'about', 'team', 'packages', 'testimonials', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors hover:text-[#FFD700] ${
                    activeSection === item ? 'text-[#FFD700]' : 'text-[#444444]'
                  }`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                  {activeSection === item && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FFD700]"
                    />
                  )}
                </button>
              ))}
            </div>

            <Button className="bg-white border-2 border-[#B8860B] text-[#2C2C2C] hover:bg-[#FFD700] hover:shadow-lg hover:shadow-[#FFD700]/30 transition-all duration-300">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/10 to-[#FFF8E1]/20"></div>
        
        {/* Parallax Background Elements */}
        <motion.div
          animate={{ y: [-30, 30, -30] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-[#FFD700] to-[#FFF8E1] rounded-full opacity-20 blur-xl"
        />
        <motion.div
          animate={{ y: [30, -30, 30] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-[#FFD700] to-[#FFF8E1] rounded-full opacity-20 blur-xl"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute top-1/2 left-1/4 w-20 h-20 bg-gradient-to-br from-[#FFD700] to-[#FFF8E1] rounded-full opacity-15 blur-lg"
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-6xl md:text-8xl font-bold text-[#2C2C2C] mb-6"
            >
              <span className="bg-gradient-to-r from-[#FFD700] to-[#B8860B] bg-clip-text text-transparent">
                Duta Wedding
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-xl md:text-2xl text-[#444444] mb-8 max-w-3xl mx-auto"
            >
              Wujudkan Pernikahan Impian Anda dengan Sentuhan Elegan dan Tak Terlupakan
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button 
                size="lg" 
                className="bg-white border-2 border-[#B8860B] text-[#2C2C2C] hover:bg-[#FFD700] hover:shadow-xl hover:shadow-[#FFD700]/40 px-8 py-4 text-lg rounded-full transition-all duration-300"
                onClick={() => scrollToSection('contact')}
              >
                Mulai Perencanaan
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-[#B8860B] text-[#2C2C2C] hover:bg-[#FFD700] hover:border-[#FFD700] px-8 py-4 text-lg rounded-full transition-all duration-300"
                onClick={() => scrollToSection('services')}
              >
                Lihat Layanan
              </Button>
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <Heart className="w-8 h-8 text-[#FFD700]" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.1 }}
          className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-[#FFF8E1]/10"
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4"
            >
              Layanan Kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#444444] max-w-2xl mx-auto"
            >
              Kami menyediakan berbagai paket layanan pernikahan yang dapat disesuaikan dengan kebutuhan Anda
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl hover:shadow-[#FFD700]/20 transition-all duration-500 overflow-hidden bg-white">
                  <CardContent className="p-6">
                    <div className="mb-4">{service.icon}</div>
                    <h3 className="text-xl font-bold text-[#2C2C2C] mb-2 group-hover:text-[#FFD700] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[#444444] mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-[#444444]">
                          <Star className="w-4 h-4 text-[#FFD700] mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gradient-to-br from-[#FFF8E1] to-white relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.15 }}
          className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/10 to-[#FFF8E1]/20"
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4"
            >
              Portfolio Kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#444444] max-w-2xl mx-auto"
            >
              Karya-karya terbaik kami yang telah membuat banyak pasangan bahagia
            </motion.p>
          </div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {[
              { key: 'all', label: 'Semua' },
              { key: 'traditional', label: 'Tradisional' },
              { key: 'modern', label: 'Modern' },
              { key: 'outdoor', label: 'Outdoor' },
              { key: 'intimate', label: 'Intim' }
            ].map((filter) => (
              <Button
                key={filter.key}
                variant={activeFilter === filter.key ? "default" : "outline"}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  activeFilter === filter.key 
                    ? 'bg-[#FFD700] hover:bg-[#B8860B] text-white shadow-lg shadow-[#FFD700]/30' 
                    : 'border-[#B8860B] text-[#2C2C2C] hover:bg-[#FFD700] hover:border-[#FFD700]'
                }`}
                onClick={() => setActiveFilter(filter.key)}
              >
                <Filter className="w-4 h-4 mr-2" />
                {filter.label}
              </Button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredGallery.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-2xl hover:shadow-[#FFD700]/20 transition-all duration-500"
              >
                <div className="relative h-64 bg-gradient-to-br from-[#FFD700]/20 to-[#FFF8E1]/40 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Camera className="w-16 h-16 text-white/80 group-hover:text-white transition-colors" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                    <Badge className="bg-[#FFD700] text-white mt-2">
                      {item.category === 'traditional' && 'Tradisional'}
                      {item.category === 'modern' && 'Modern'}
                      {item.category === 'outdoor' && 'Outdoor'}
                      {item.category === 'intimate' && 'Intim'}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-[#FFF8E1] to-white relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.1 }}
          className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-[#FFF8E1]/15"
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4"
            >
              Tentang Duta Wedding
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#444444] max-w-2xl mx-auto"
            >
              Mengenal kami lebih dekat dan visi kami dalam mewujudkan pernikahan impian Anda
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500">
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-4">Our Story</h3>
                <p className="text-[#444444] leading-relaxed mb-4">
                  Duta Wedding didirikan pada tahun 2010 dengan passion dan dedikasi tinggi dalam industri pernikahan. 
                  Berawal dari pengalaman pribadi pendiri yang merasa kesulitan menemukan wedding organizer yang 
                  dapat memahami keinginan dan budget mereka.
                </p>
                <p className="text-[#444444] leading-relaxed">
                  Selama lebih dari 13 tahun, kami telah membantu lebih dari 1000 pasangan untuk mewujudkan 
                  pernikahan impian mereka dengan berbagai konsep, dari tradisional hingga modern, dari intimate 
                  hingga grand wedding.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500 text-center">
                  <div className="text-3xl font-bold text-[#FFD700] mb-2">1000+</div>
                  <div className="text-[#444444]">Pasangan Bahagia</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500 text-center">
                  <div className="text-3xl font-bold text-[#B8860B] mb-2">13+</div>
                  <div className="text-[#444444]">Tahun Pengalaman</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500 text-center">
                  <div className="text-3xl font-bold text-[#FFD700] mb-2">50+</div>
                  <div className="text-[#444444]">Tim Profesional</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500 text-center">
                  <div className="text-3xl font-bold text-[#B8860B] mb-2">100%</div>
                  <div className="text-[#444444]">Kepuasan Klien</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500">
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-4">Visi & Misi</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-[#FFD700] mb-2">Visi</h4>
                    <p className="text-[#444444]">
                      Menjadi wedding organizer terdepan di Indonesia yang mengutamakan kepuasan klien dan 
                      menciptakan pengalaman pernikahan yang tak terlupakan.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-[#B8860B] mb-2">Misi</h4>
                    <ul className="space-y-2 text-[#444444]">
                      <li className="flex items-start">
                        <Heart className="w-5 h-5 text-[#FFD700] mr-2 mt-0.5 flex-shrink-0" />
                        Memberikan pelayanan terbaik dengan hati dan passion
                      </li>
                      <li className="flex items-start">
                        <Heart className="w-5 h-5 text-[#FFD700] mr-2 mt-0.5 flex-shrink-0" />
                        Menghadirkan konsep pernikahan yang unik dan personal
                      </li>
                      <li className="flex items-start">
                        <Heart className="w-5 h-5 text-[#FFD700] mr-2 mt-0.5 flex-shrink-0" />
                        Membangun kepercayaan dan hubungan jangka panjang dengan klien
                      </li>
                      <li className="flex items-start">
                        <Heart className="w-5 h-5 text-[#FFD700] mr-2 mt-0.5 flex-shrink-0" />
                        Terus berinovasi dalam mengikuti trend pernikahan modern
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#FFD700] to-[#B8860B] p-8 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/30 transition-all duration-500 text-white">
                <h3 className="text-2xl font-bold mb-4">Mengapa Memilih Kami?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Tim profesional dan berpengalaman
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Paket fleksibel sesuai budget
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Vendor terpercaya dan berkualitas
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Perencanaan detail dan terorganisir
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-white relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.08 }}
          className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-[#FFF8E1]/10"
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4"
            >
              Tim Profesional Kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#444444] max-w-2xl mx-auto"
            >
              Kenali tim ahli kami yang akan mewujudkan pernikahan impian Anda
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl hover:shadow-[#FFD700]/20 transition-all duration-500 overflow-hidden bg-white">
                  <CardContent className="p-0">
                    <div className="relative h-64 bg-gradient-to-br from-[#FFD700]/20 to-[#FFF8E1]/40 overflow-hidden">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                          <Users className="w-12 h-12 text-[#FFD700]" />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-[#2C2C2C] mb-1">{member.name}</h3>
                      <p className="text-[#FFD700] font-semibold mb-3">{member.role}</p>
                      <p className="text-[#444444] text-sm mb-4">{member.bio}</p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-[#2C2C2C] text-sm">Keahlian:</h4>
                        <div className="flex flex-wrap gap-2">
                          {member.expertise.map((skill, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs bg-[#FFF8E1] text-[#B8860B]">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 bg-gradient-to-br from-[#FFF8E1] to-white relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.1 }}
          className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/8 to-[#FFF8E1]/15"
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4"
            >
              Paket Pernikahan
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#444444] max-w-2xl mx-auto"
            >
              Pilih paket yang sesuai dengan anggaran dan kebutuhan pernikahan Anda
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl hover:shadow-[#FFD700]/25 transition-all duration-500 overflow-hidden relative bg-white">
                  {index === 1 && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#FFD700] to-[#B8860B] text-white text-center py-2 text-sm font-semibold shadow-lg">
                      MOST POPULAR
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-[#2C2C2C] mb-4 text-center">{pkg.name}</h3>
                    <div className="text-center mb-6">
                      <span className="text-4xl font-bold text-[#FFD700]">{pkg.price}</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-[#444444]">
                          <Heart className="w-4 h-4 text-[#FFD700] mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full bg-white border-2 border-[#B8860B] text-[#2C2C2C] hover:bg-[#FFD700] hover:shadow-lg hover:shadow-[#FFD700]/40 py-3 rounded-full transition-all duration-300"
                      onClick={() => openBookingModal(pkg.name)}
                    >
                      Pilih Paket
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-[#FFF8E1] to-white relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.08 }}
          className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-[#FFF8E1]/12"
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4"
            >
              Testimoni Klien
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#444444] max-w-2xl mx-auto"
            >
              Dengarkan pengalaman mereka yang telah mempercayakan hari bahagia mereka kepada kami
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500 bg-white">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-[#FFD700] fill-current" />
                      ))}
                    </div>
                    <p className="text-[#444444] mb-4 italic">"{testimonial.content}"</p>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-full flex items-center justify-center text-white font-bold mr-3">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#2C2C2C]">{testimonial.name}</h4>
                        <p className="text-sm text-[#444444]">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-[#FFF8E1] to-white relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.08 }}
          className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-[#FFF8E1]/12"
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4"
            >
              Hubungi Kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#444444] max-w-2xl mx-auto"
            >
              Mari wujudkan pernikahan impian Anda bersama kami
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="border-0 shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500 bg-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-[#2C2C2C] mb-6">Kirim Pesan</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">Nama Lengkap</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Nomor Telepon</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Pesan</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        rows={4}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-white border-2 border-[#B8860B] text-[#2C2C2C] hover:bg-[#FFD700] hover:shadow-lg hover:shadow-[#FFD700]/40 py-3 transition-all duration-300">
                      Kirim Pesan
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <Card className="border-0 shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500 bg-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-[#2C2C2C] mb-6">Informasi Kontak</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Phone className="w-6 h-6 text-[#FFD700] mr-3" />
                      <span className="text-[#444444]">+62 812-3456-7890</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="w-6 h-6 text-[#FFD700] mr-3" />
                      <span className="text-[#444444]">info@dutawedding.com</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-6 h-6 text-[#FFD700] mr-3" />
                      <span className="text-[#444444]">Jl. Wedding No. 123, Jakarta</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl hover:shadow-[#FFD700]/20 transition-all duration-500 bg-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-[#2C2C2C] mb-6">Jam Operasional</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[#444444]">Senin - Jumat</span>
                      <span className="text-[#2C2C2C] font-semibold">09:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#444444]">Sabtu</span>
                      <span className="text-[#2C2C2C] font-semibold">10:00 - 16:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#444444]">Minggu</span>
                      <span className="text-[#2C2C2C] font-semibold">Tutup</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-8 h-8 text-[#FFD700]" />
                <span className="text-2xl font-bold">Duta Wedding</span>
              </div>
              <p className="text-[#cccccc]">
                Profesional wedding organizer yang akan membuat hari pernikahan Anda menjadi tak terlupakan.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-[#cccccc]">
                <li><a href="#" className="hover:text-[#FFD700] transition-colors">Pernikahan Tradisional</a></li>
                <li><a href="#" className="hover:text-[#FFD700] transition-colors">Pernikahan Modern</a></li>
                <li><a href="#" className="hover:text-[#FFD700] transition-colors">Pernikahan Outdoor</a></li>
                <li><a href="#" className="hover:text-[#FFD700] transition-colors">Pernikahan Intim</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-[#cccccc]">
                <li><a href="#home" className="hover:text-[#FFD700] transition-colors">Beranda</a></li>
                <li><a href="#services" className="hover:text-[#FFD700] transition-colors">Layanan</a></li>
                <li><a href="#portfolio" className="hover:text-[#FFD700] transition-colors">Portfolio</a></li>
                <li><a href="#about" className="hover:text-[#FFD700] transition-colors">Tentang Kami</a></li>
                <li><a href="#team" className="hover:text-[#FFD700] transition-colors">Tim Kami</a></li>
                <li><a href="#packages" className="hover:text-[#FFD700] transition-colors">Paket</a></li>
                <li><a href="#contact" className="hover:text-[#FFD700] transition-colors">Kontak</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-white">
                  FB
                </Button>
                <Button variant="outline" size="sm" className="border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-white">
                  IG
                </Button>
                <Button variant="outline" size="sm" className="border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-white">
                  TW
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-[#333333] mt-8 pt-8 text-center text-[#cccccc]">
            <p>© 2024 Duta Wedding. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Form Booking Pernikahan</h3>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="selectedPackage">Paket yang Dipilih</Label>
                  <Input
                    id="selectedPackage"
                    name="selectedPackage"
                    value={bookingData.selectedPackage}
                    onChange={handleBookingInputChange}
                    readOnly
                    className="mt-1 bg-gray-50"
                  />
                </div>
                
                <div>
                  <Label htmlFor="weddingDate">Tanggal Pernikahan</Label>
                  <Input
                    id="weddingDate"
                    name="weddingDate"
                    type="date"
                    value={bookingData.weddingDate}
                    onChange={handleBookingInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="guestCount">Perkiraan Jumlah Tamu</Label>
                  <select
                    id="guestCount"
                    name="guestCount"
                    value={bookingData.guestCount}
                    onChange={handleBookingInputChange}
                    required
                    className="w-full mt-1 px-3 py-2 border border-[#B8860B] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                  >
                    <option value="">Pilih jumlah tamu</option>
                    <option value="50-100">50 - 100 orang</option>
                    <option value="100-200">100 - 200 orang</option>
                    <option value="200-300">200 - 300 orang</option>
                    <option value="300-500">300 - 500 orang</option>
                    <option value="500+">500+ orang</option>
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="budget">Budget Perkiraan</Label>
                  <select
                    id="budget"
                    name="budget"
                    value={bookingData.budget}
                    onChange={handleBookingInputChange}
                    required
                    className="w-full mt-1 px-3 py-2 border border-[#B8860B] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                  >
                    <option value="">Pilih range budget</option>
                    <option value="20-30jt">Rp 20 - 30 juta</option>
                    <option value="30-50jt">Rp 30 - 50 juta</option>
                    <option value="50-75jt">Rp 50 - 75 juta</option>
                    <option value="75-100jt">Rp 75 - 100 juta</option>
                    <option value="100jt+">Rp 100 juta+</option>
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="specialRequests">Permintaan Khusus (Opsional)</Label>
                  <Textarea
                    id="specialRequests"
                    name="specialRequests"
                    value={bookingData.specialRequests}
                    onChange={handleBookingInputChange}
                    className="mt-1"
                    rows={4}
                    placeholder="Ceritakan tentang konsep pernikahan impian Anda atau permintaan khusus lainnya..."
                  />
                </div>
                
                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 bg-white border-2 border-[#B8860B] text-[#2C2C2C] hover:bg-[#FFD700] hover:shadow-lg hover:shadow-[#FFD700]/40 transition-all duration-300"
                  >
                    Batal
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-white border-2 border-[#B8860B] text-[#2C2C2C] hover:bg-[#FFD700] hover:shadow-lg hover:shadow-[#FFD700]/40 transition-all duration-300"
                  >
                    Kirim Booking
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}