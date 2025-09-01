import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import bloghero from "../assets/bloghero.mp4";
import Header from "../Header";
import Footer from "../Footer";
import image1 from "../assets/1.jpeg";
import image2 from "../assets/2.png";
import image3 from "../assets/3.jpeg";
import quiz from "../assets/digital quiz.jpg";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../LanguageContext";

export default function BlogHero({ darkTheme, setDarkTheme }) {
    const { t } = useLanguage();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    summary: '',
    content: '',
    image: '',
    author: '',
    authorImage: '',
    instagram: '',
    facebook: '',
    whatsapp: '',
    linkedin: '',
    date: ''
  });
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    const loadBlogs = () => {
      const stored = JSON.parse(localStorage.getItem("blogs")) || [];
      setBlogs(stored);
    };
    loadBlogs();
    // Listen for storage changes (from AdminDashboard)
    const handleStorage = (e) => {
      if (e.key === 'blogs' || e.key === 'blogs_update') {
        loadBlogs();
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Remove blog
  useEffect(() => {
    const loadBlogs = () => {
      const stored = JSON.parse(localStorage.getItem("blogs")) || [];
      setBlogs(stored);
    };
    loadBlogs();

    const handleStorage = (e) => {
      if (e.key === 'blogs' || e.key === 'blogs_update') {
        loadBlogs();
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);



  // Edit blog
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditForm({ ...blogs[index] });
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSave = () => {
    const updated = blogs.map((b, i) => (i === editIndex ? { ...editForm } : b));
    setBlogs(updated);
    localStorage.setItem("blogs", JSON.stringify(updated));
    setShowEditModal(false);
  };

  const handleOptionClick = (index) => {
    if (selectedOption === null) {
      setSelectedOption(index);
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    if (currentQuestion < 9) { // 10 questions total (0-9)
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    setSelectedOption(null);
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };
  const articles = (() => [
    {
      id: 1,
      title: t('article1Title'),
      excerpt: t('article1Excerpt'),
      imgSrc: image1,
      link: "/blog/article/1",
    },
    {
      id: 2,
      title: t('article2Title'),
      excerpt: t('article2Excerpt'),
      imgSrc: image2,
      link: "/blog/article/2",
    },
    {
      id: 3,
      title: t('article3Title'),
      excerpt: t('article3Excerpt'),
      imgSrc: image3,
      link: "/blog/article/3",
    },
  ])();
  // Inside your BlogHero component, below Featured Articles section:

  const mythsAndFacts = [
    {
      myth: t('myth1'),
      fact: t('fact1'),
    },
    {
      myth: t('myth2'),
      fact: t('fact2'),
    },
    {
      myth: t('myth3'),
      fact: t('fact3'),
    },
    {
      myth: t('myth4'),
      fact: t('fact4'),
    },
    {
      myth: t('myth5'),
      fact: t('fact5'),
    },
    {
      myth: t('myth6'),
      fact: t('fact6'),
    },
  ];
  const categories = [
    t('seo'),
    t('contentMarketing'),
    t('socialMedia'),
    t('emailMarketing'),
    t('ppcAdvertising'),
    t('analytics'),
  ];



  const navigate = useNavigate();

  return (
    <>
      <Header darkTheme={darkTheme} setDarkTheme={setDarkTheme} />

      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={bloghero}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-4xl text-center px-6">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {t('insightsStrategies')}
          </motion.h1>

          <motion.p
            className="mt-6 text-lg md:text-xl text-gray-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {t('blogHeroDescription')}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <a
              href="#articles"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#articles")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-[linear-gradient(to_right,#b57edc,#a259c6,#8d4bb7,#7b3fa2,#6c3483)] text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition"
            >
              {t('explore')}
            </a>
          </motion.div>
        </div>
      </section>

      {/* User Blogs Section */}
      {blogs.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16 rounded-lg">
          <h2 className="text-3xl font-bold text-center mb-12 text-orange-400">{t('latestBlogs')}</h2>
          <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-3">
            {blogs.map((blog, i) => (
              <article
                key={i}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 relative"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{blog.title}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <img src={blog.authorImage} alt={blog.author} className="w-8 h-8 rounded-full object-cover" />
                    <span className="text-sm text-gray-600">{t('by')} {blog.author}</span>
                  </div>
                  <p className="text-gray-700 mb-5">{blog.summary}</p>
                  <div className="flex gap-2 flex-wrap mb-2">
                    {blog.instagram && <a href={blog.instagram} target="_blank" rel="noopener noreferrer" className="text-pink-400 underline">Instagram</a>}
                    {blog.facebook && <a href={blog.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">Facebook</a>}
                    {blog.whatsapp && <a href={blog.whatsapp} target="_blank" rel="noopener noreferrer" className="text-green-400 underline">WhatsApp</a>}
                    {blog.linkedin && <a href={blog.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-300 underline">LinkedIn</a>}
                  </div>
                  <div className="text-xs text-gray-400 mb-2">{blog.date}</div>
                  <p className="text-gray-500 text-sm line-clamp-3">{blog.content}</p>
                  {/* Edit/Remove buttons removed for public blog page */}
                </div>
              </article>
            ))}
            {/* Edit Modal removed for public blog page */}
          </div>
        </section>
      )}
      {/* Featured Articles Section */}

      <section
        id="articles"
        className={`max-w-full mx-auto px-6 py-16 rounded-lg ${darkTheme ? 'bg-black' : ''}`}
      >
        <h2 className={`text-3xl font-bold text-center mb-12 ${darkTheme ? 'text-white' : 'text-white'}`}>
          {t('featuredArticles')}
        </h2>
        <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-3">
          {articles.map(({ id, title, excerpt, imgSrc, link }) => (
            <article
              key={id}
              className={`${darkTheme ? 'bg-[#232136] text-white' : 'bg-white text-black'} rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300`}
            >
              <img
                src={imgSrc}
                alt={title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className={`text-justify mb-5 ${darkTheme ? 'text-white' : 'text-gray-700'}`}>{excerpt}</p>
                <button
                  className={`font-semibold hover:underline ${darkTheme ? 'text-[#fff]' : 'text-indigo-600'}`}
                  onClick={() => navigate(`/blog/article/${id}`, { state: { title, excerpt, imgSrc } })}
                >
                  {t('readMore')}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>




      <section className="w-full bg-[#c7a6fa] py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-12">
          {/* Left side: Categories list  */}
          <div className="md:w-2/4">
            <h2 className="text-3xl font-bold mb-6 border-b text-violet-900 border-violet-400 pb-3">
              {t('categories')}
            </h2>
            <div className="mb-6  text-black text-justify">
              <p>
                {t('categoriesDescription')}
              </p>

              <p className="mt-4 font-semibold">{t('categoriesGainTitle')}</p>

              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>{t('categoriesGain1')}</li>
                <li>{t('categoriesGain2')}</li>
                <li>{t('categoriesGain3')}</li>
                <li>{t('categoriesGain4')}</li>
                <li>{t('categoriesGain5')}</li>
              </ul>
            </div>



          </div>

          {/* Right side: 6 cards in 2 columns x 3 rows */}
          <div className="md:w-2/4 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {(() => {
              const cards = [
                {
                  id: 1,
                  title: t('seoBasics'),
                  description: t('seoBasicsDesc'),
                },
                {
                  id: 2,
                  title: t('contentStrategy'),
                  description: t('contentStrategyDesc'),
                },
                {
                  id: 3,
                  title: t('socialMediaTactics'),
                  description: t('socialMediaTacticsDesc'),
                },
                {
                  id: 4,
                  title: t('emailCampaigns'),
                  description: t('emailCampaignsDesc'),
                },
                {
                  id: 5,
                  title: t('ppcFundamentals'),
                  description: t('ppcFundamentalsDesc'),
                },
                {
                  id: 6,
                  title: t('dataAnalytics'),
                  description: t('dataAnalyticsDesc'),
                },
              ];
              return cards.map(({ id, title, description }) => (
                              <div
                  key={id}
                  className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h3 className="text-xl font-semibold  text-center mb-2">{title}</h3>

                </div>
              ));
            })()}
            </div>
        </div>
      </section>




      <section className={`w-full py-16 ${darkTheme ? 'bg-black' : ''}`}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className={`text-3xl font-bold text-center mb-12 ${darkTheme ? 'text-white' : 'text-violet-600'}`}>
            {t('mythsFacts')}
          </h2>
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12 ${darkTheme ? 'text-white' : 'text-gray-800'}`}>
            {mythsAndFacts.map(({ myth, fact }, idx) => (
              <div key={idx}>
                <p className={`font-semibold mb-1 ${darkTheme ? 'text-white' : 'text-black'}`}>{t('myth')}</p>
                <p className="italic mb-3">"{myth}"</p>
                <p className={`font-semibold mb-1 ${darkTheme ? 'text-[#a259c6]' : 'text-violet-600'}`}>{t('fact')}</p>
                <p>{fact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      <section className="w-full bg-[#c7a6fa] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-violet-600 text-center mb-12 text-gray-900">
            {t('digitalMarketingTools')}
          </h2>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 bg-white rounded-lg overflow-hidden">
              <thead className="bg-violet-600 text-white">
                <tr>
                  <th className="py-3 px-6 text-left">{t('tool')}</th>
                  <th className="py-3 px-6 text-left">{t('pricing')}</th>
                  <th className="py-3 px-6 text-left">{t('features')}</th>
                  <th className="py-3 px-6 text-left">{t('bestFor')}</th>
                  <th className="py-3 px-6 text-left">{t('userRating')}</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-6 font-semibold">{t('googleAnalytics')}</td>
                  <td className="py-4 px-6">{t('free')}</td>
                  <td className="py-4 px-6">{t('webAnalyticsTrafficTracking')}</td>
                  <td className="py-4 px-6">{t('allBusinesses')}</td>
                  <td className="py-4 px-6">4.7/5</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-6 font-semibold">{t('semrush')}</td>
                  <td className="py-4 px-6">$119.95/month</td>
                  <td className="py-4 px-6">{t('seoPpcContentMarketing')}</td>
                  <td className="py-4 px-6">{t('marketersAgencies')}</td>
                  <td className="py-4 px-6">4.5/5</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-6 font-semibold">{t('hubspot')}</td>
                  <td className="py-4 px-6">Free - Custom pricing</td>
                  <td className="py-4 px-6">{t('crmEmailMarketingAutomation')}</td>
                  <td className="py-4 px-6">{t('smbsToEnterprises')}</td>
                  <td className="py-4 px-6">4.4/5</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-6 font-semibold">{t('mailchimp')}</td>
                  <td className="py-4 px-6">Free - $299/month</td>
                  <td className="py-4 px-6">{t('emailMarketingAutomation')}</td>
                  <td className="py-4 px-6">{t('smallToMediumBusinesses')}</td>
                  <td className="py-4 px-6">4.3/5</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-6 font-semibold">{t('hootsuite')}</td>
                  <td className="py-4 px-6">$49/month</td>
                  <td className="py-4 px-6">{t('socialMediaManagement')}</td>
                  <td className="py-4 px-6">{t('socialMediaTeams')}</td>
                  <td className="py-4 px-6">4.2/5</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-6 font-semibold">{t('googleAds')}</td>
                  <td className="py-4 px-6">{t('payPerClick')}</td>
                  <td className="py-4 px-6">{t('ppcAdvertisingPlatform')}</td>
                  <td className="py-4 px-6">{t('advertisers')}</td>
                  <td className="py-4 px-6">4.6/5</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className={`max-w-full mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center rounded-lg shadow-md ${darkTheme ? 'bg-black' : 'bg-gray-50'}`}>
        {/* Left Side Image */}
        <div>
          <img
            src={quiz}
            alt="Digital Marketing Quiz"
            className="rounded-lg shadow-lg w-full object-cover max-h-[400px]"
            loading="lazy"
          />
        </div>
        {/* Right Side Quiz */}
        <div className={`${darkTheme ? 'bg-black text-white' : 'bg-white'} p-8 rounded-lg shadow-md`}>
          <h2 className={`text-2xl font-bold mb-6 ${darkTheme ? 'text-white' : 'text-violet-600'}`}>
            {t('digitalMarketingQuiz')}
          </h2>
          {(() => {
             const questions = [
               {
                 question: t('quizQuestion1'),
                 options: [
                   t('quizOption1a'),
                   t('quizOption1b'),
                   t('quizOption1c'),
                   t('quizOption1d'),
                 ],
                 correctIndex: 0,
               },
               {
                 question: t('quizQuestion2'),
                 options: [t('quizOption2a'), t('quizOption2b'), t('quizOption2c'), t('quizOption2d')],
                 correctIndex: 1,
               },
               {
                 question: t('quizQuestion3'),
                 options: [
                   t('quizOption3a'),
                   t('quizOption3b'),
                   t('quizOption3c'),
                   t('quizOption3d'),
                 ],
                 correctIndex: 0,
               },
               {
                 question: t('quizQuestion4'),
                 options: [t('quizOption4a'), t('quizOption4b'), t('quizOption4c'), t('quizOption4d')],
                 correctIndex: 0,
               },
               {
                 question: t('quizQuestion5'),
                 options: [
                   t('quizOption5a'),
                   t('quizOption5b'),
                   t('quizOption5c'),
                   t('quizOption5d'),
                 ],
                 correctIndex: 1,
               },
               {
                 question: t('quizQuestion6'),
                 options: [t('quizOption6a'), t('quizOption6b'), t('quizOption6c'), t('quizOption6d')],
                 correctIndex: 1,
               },
               {
                 question: t('quizQuestion7'),
                 options: [
                   t('quizOption7a'),
                   t('quizOption7b'),
                   t('quizOption7c'),
                   t('quizOption7d'),
                 ],
                 correctIndex: 0,
               },
               {
                 question: t('quizQuestion8'),
                 options: [t('quizOption8a'), t('quizOption8b'), t('quizOption8c'), t('quizOption8d')],
                 correctIndex: 0,
               },
               {
                 question: t('quizQuestion9'),
                 options: [
                   t('quizOption9a'),
                   t('quizOption9b'),
                   t('quizOption9c'),
                   t('quizOption9d'),
                 ],
                 correctIndex: 0,
               },
               {
                 question: t('quizQuestion10'),
                 options: [
                   t('quizOption10a'),
                   t('quizOption10b'),
                   t('quizOption10c'),
                   t('quizOption10d'),
                 ],
                 correctIndex: 0,
               },
             ];
             
             return (
               <>
                 <p className="text-lg mb-8">{questions[currentQuestion].question}</p>
                 <div className="flex flex-col gap-4">
                   {questions[currentQuestion].options.map((option, idx) => {
                     let bgColor = darkTheme ? 'bg-[#18181c] hover:bg-[#232136] text-white' : 'bg-gray-100 hover:bg-gray-200';
                     if (selectedOption !== null) {
                       if (idx === questions[currentQuestion].correctIndex) {
                         bgColor = darkTheme ? 'bg-green-900 bg-opacity-40 cursor-default' : 'bg-green-100 bg-opacity-40 cursor-default';
                       } else if (idx === selectedOption && selectedOption !== questions[currentQuestion].correctIndex) {
                         bgColor = darkTheme ? 'bg-red-900 bg-opacity-40 cursor-default' : 'bg-red-100 bg-opacity-40 cursor-default';
                       } else {
                         bgColor = darkTheme ? 'bg-[#232136] cursor-default text-white' : 'bg-gray-100 cursor-default';
                       }
                     }
                     return (
                       <button
                         key={idx}
                         className={`text-left p-3 rounded border border-gray-300 ${bgColor} transition-colors duration-300`}
                         onClick={() => handleOptionClick(idx)}
                         disabled={selectedOption !== null}
                       >
                         {option}
                       </button>
                     );
                   })}
                 </div>
                 <div className="flex justify-between mt-8">
                   <button
                     onClick={prevQuestion}
                     disabled={currentQuestion === 0}
                     className={`px-4 py-2 rounded ${currentQuestion === 0
                         ? darkTheme ? 'bg-gray-700 cursor-not-allowed text-white' : 'bg-gray-300 cursor-not-allowed'
                         : darkTheme ? 'bg-[#a259c6] text-white hover:bg-[#7c5dc7]' : 'bg-violet-600 text-white hover:bg-violet-700'
                       }`}
                   >
                     {t('previous')}
                   </button>
                   <button
                     onClick={nextQuestion}
                     disabled={currentQuestion === 9}
                     className={`px-4 py-2 rounded ${currentQuestion === 9
                         ? darkTheme ? 'bg-gray-700 cursor-not-allowed text-white' : 'bg-gray-300 cursor-not-allowed'
                         : darkTheme ? 'bg-[#a259c6] text-white hover:bg-[#7c5dc7]' : 'bg-violet-600 text-white hover:bg-violet-700'
                       }`}
                   >
                     {t('next')}
                   </button>
                 </div>
                 <p className={`mt-6 text-sm text-center ${darkTheme ? 'text-white' : 'text-gray-600'}`}>
                   {t('question')} {currentQuestion + 1} {t('of')} 10
                 </p>
               </>
             );
           })()}
         </div>
      
      </section>



      <Footer darkTheme={darkTheme} />
    </>
  );
}
