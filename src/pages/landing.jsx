import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent } from '@/components/ui/carousel'
import React from 'react'
import { Link } from 'react-router-dom'
import companies from '../data/companies.json'
import Autoplay from 'embla-carousel-autoplay'


function LandingPage() {
  return (
    <main className='flex flex-col gap-10 sm:gap-20 py-10 sm:py-20'>
      <section className='text-center'>
        <h1 className='flex flex-col items-center justify-center gradient-title text-4xl font-extrabold sm:text-6xl lg:text-8xl
        tracking-tighter py-4'>Find Your Dream Job
         <span className='flex items-center gap-2 sm:gap-6'><img src='./joblogo.jpg' alt='Joblog' className='h-14 sm:h-24 lg:h-32'/></span></h1>
      </section>
      <div className='flex gap-6 justify-center'>
        <Link to ='/jobs'>
       <Button variant="blue" size="xl">Find Jobs</Button>
       </Link>
         <Link to ='/post-job'>
       <Button size="xl" variant="destructive">Post Jobs</Button>
       </Link>
         </div>
       {/*  carosel */}
        <Carousel plugins={[
          Autoplay ({delay:2000})]} className="w-full py-10">
          <CarouselContent className="flex gap-5 sm:gap-20 items-center">
           {companies.map(({name,id,path})=>{
        return(
          <corouselItem key={id} className="basic-1/3 lg:basis-1/6" >
            <img src={path} alt={name}
            className='h-9 sm:h-14 object-contain'/>
          </corouselItem>
        );
      })}
      </CarouselContent>
      </Carousel>

  
    {/* banner */}
    <section>
      {/* cards */}
    </section>
    {/* accordian */}
    </main>


  )
}

export default LandingPage