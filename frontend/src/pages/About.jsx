import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-1/10 md:max-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>

          <p>Welcome to Nazobooks, the online portal of Bengali Literature.  We were born from a love for reading. We offer a wide range of books from every genre at your fingertips. Our shelves boast an appealing assortment of stories, from some spine-tingling horror to thrilling thrillers, magical adventures, mysterious tales and thought-provoking fiction.  We believe that books are-not just made of paper and ink—they are journeys, emotions, and experiences that last with you for ever.</p>
          <p>Nazobooks is dedicated to delivering quality books to individuals spanning the globe. In today’s fast-paced world, not many of us bother to read books but we are here to change that.  Every item in our store we choose will inspire you, entertain you and challenge your imagination. Our goal is to build a community of readers who enjoy travelling the worlds of words just like us. Nazobooks is a celebration of reading, Bengali literature and everything in between. The easy-to-browse website allows for a quick delivery, all while maintaining the satisfaction of their customers.</p>
          <b className='text-gray-800'>Our Missions</b>
          <p>We aim to make Bengali books available to readers across the globe to bring back the love of reading in a time where books are often undervalued.  Our aim is to connect individuals with stories through thrills, mysteries, fantastical fun, thoughts, etc. Not just that! We also wish to build a community that appreciates the power of imagination, knowledge and the joy of reading.</p>
        </div>
      </div>

      <div className='text-2xl py-4'>
        <Title text1 = {'WHY'} text2 = {'CHOOSE US'}/>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b className='text-xl'>Quality Assurance:</b>
            <p className='text-gray-600'>Every book at Nazobooks is carefully selected to ensure authenticity, excellent condition, and engaging content, so you receive a reading experience that meets the highest standards.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b className='text-xl'>Convenience:</b>
            <p className='text-gray-600'>Shop anytime, anywhere, and enjoy a seamless online experience with fast delivery, easy browsing, and a wide variety of Bengali books at your fingertips.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b className='text-xl'>Exceptional Customer Service:</b>
            <p className='text-gray-600'>Our dedicated team is always ready to assist, answer questions, and ensure a smooth, satisfying experience for every reader, making your journey with Nazobooks enjoyable and stress-free.</p>
          </div>
      </div>

      <NewsletterBox/>

    </div>
  )
}

export default About
