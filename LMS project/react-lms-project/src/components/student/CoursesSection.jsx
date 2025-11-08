import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import CourseCard from './CourseCard'

const CoursesSection = () => {

  const {allCourses} = useContext(AppContext)



  return (
    <div className="w-full pt-12 pb-16 px-4 sm:px-10 md:px-14 lg:px-20 flex flex-col items-center">
      <h2 className="text-3xl font-medium text-gray-800 text-center">
        Learn from the best
      </h2>

      <p className="text-base text-gray-500 mt-3 max-w-2xl text-center mx-auto">
        Discover our top-rated courses across various categories. From coding and design to business and wellness, our courses are crafted to deliver results.
      </p>

      <div className="grid grid-cols-4 px-0 my-16 gap-4">
        {allCourses.slice(0, 4).map((course, index) => <CourseCard key ={index} course = {course}/>)}
      </div>




      <Link
        to="/course-list"
        onClick={() => scrollTo(0, 0)}
        className="mt-6 inline-block text-gray-600 border border-gray-400/50 px-8 py-3 rounded hover:bg-gray-100 transition-all duration-200"
      >
        Show all courses
      </Link>
    </div>
  )
}

export default CoursesSection
