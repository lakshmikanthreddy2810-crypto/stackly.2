import React from "react";
import { useParams, Link } from "react-router-dom";
import { useLanguage } from "../LanguageContext";
import image1 from "../assets/1.jpeg";
import image2 from "../assets/2.png";
import image3 from "../assets/3.jpeg";
import Header from "../Header";
import Footer from "../Footer";

const ArticleDetail = () => {
  const { t } = useLanguage();
  
  const articleDetails = [
    {
      id: "1",
      title: t('article1Title'),
      imgSrc: image1,
      content: (
        <>
          <h3 className="text-xl font-semibold mb-2">1. {t('article1Section1Title')}</h3>
          <p className="mb-6">
            {t('article1Section1Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">2. {t('article1Section2Title')}</h3>
          <p className="mb-6">
            {t('article1Section2Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">3. {t('article1Section3Title')}</h3>
          <p className="mb-6">
            {t('article1Section3Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">4. {t('article1Section4Title')}</h3>
          <p className="mb-6">
            {t('article1Section4Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">5. {t('article1Section5Title')}</h3>
          <p className="mb-6">
            {t('article1Section5Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">6. {t('article1Section6Title')}</h3>
          <p>
            {t('article1Section6Content')}
          </p>
        </>
      ),
    },

    {
      id: "2",
      title: t('article2Title'),
      imgSrc: image2,
      content: (
        <>
          <h3 className="text-xl font-semibold mb-2">1. {t('article2Section1Title')}</h3>
          <p className="mb-6">
            {t('article2Section1Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">2. {t('article2Section2Title')}</h3>
          <p className="mb-6">
            {t('article2Section2Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">3. {t('article2Section3Title')}</h3>
          <p className="mb-6">
            {t('article2Section3Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">4. {t('article2Section4Title')}</h3>
          <p className="mb-6">
            {t('article2Section4Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">5. {t('article2Section5Title')}</h3>
          <p className="mb-6">
            {t('article2Section5Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">6. {t('article2Section6Title')}</h3>
          <p>
            {t('article2Section6Content')}
          </p>
        </>
      ),
    },

    {
      id: "3",
      title: t('article3Title'),
      imgSrc: image3,
      content: (
        <>
          <h3 className="text-xl font-semibold mb-2">1. {t('article3Section1Title')}</h3>
          <p className="mb-6">
            {t('article3Section1Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">2. {t('article3Section2Title')}</h3>
          <p className="mb-6">
            {t('article3Section2Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">3. {t('article3Section3Title')}</h3>
          <p className="mb-6">
            {t('article3Section3Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">4. {t('article3Section4Title')}</h3>
          <p className="mb-6">
            {t('article3Section4Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">5. {t('article3Section5Title')}</h3>
          <p className="mb-6">
            {t('article3Section5Content')}
          </p>

          <h3 className="text-xl font-semibold mb-2">6. {t('article3Section6Title')}</h3>
          <p>
            {t('article3Section6Content')}
          </p>
        </>
      ),
    }
  ];

  const { id } = useParams();
  const article = articleDetails.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">{t('articleNotFound')}</h2>
        <Link to="/blog" className="text-violet-600 hover:underline">{t('backToBlog')}</Link>
      </div>
    );
  }

  return (
    <div className="w-full  px-4">
      <Header />
      <Link to="/blog" className="text-violet-600 pt-20mt-20 hover:underline">← {t('backToBlog')}</Link>
      <img src={article.imgSrc} alt={article.title} className="w-full h-100 object-cover rounded-lg mb-8" />
      <h1 className="text-4xl font-bold mb-6 text-violet-700">{article.title}</h1>
      <div className="text-lg text-gray-800 mb-8">{article.content}</div>
      <Link to="/blog" className="text-violet-600 hover:underline">← {t('backToBlog')}</Link>
      <Footer />
    </div>
  )
}

export default ArticleDetail;