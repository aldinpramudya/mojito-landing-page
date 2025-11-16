import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/all'
import gsap from 'gsap'
import React from 'react'

const About = () => {
    useGSAP(() => {
        const titleSplit = SplitText.create('#about h2', {
            type: 'words'
        })

        gsap.timeline({
            scrollTrigger: {
                trigger: '#about',
                start: 'top center',
            }
            // Animasi Untuk Title Sebelah Kiri
        }).from(titleSplit.words, {
            opacity: 0,
            duration: 1,
            yPercent: 100,
            ease: 'expo.out',
            stagger: 0.02
            // Animasi Gambar
        }).from('.top-grid div, .bottom-grid div', {
            opacity: 0,
            duration: 1,
            ease: 'power1.inOut',
            stagger: 0.04,
        }, '-=0.5')
    })

    return (
        <div id="about">
            <div className="mb-16 md:px-0 px-5">
                {/* Subcontent Start */}
                <div className="content">
                    <div className="md:col-span-8">
                        <p className="badge">Best Cocktails</p>
                        <h2>
                            Where Creative Meets Precision <br /> in Every Sip
                        </h2>
                    </div>
                    <div className="sub-content">
                        <p>
                           "a Classic yet superb bar and cocktails experience that leaves you only wanting more"
                        </p>
                        <div>
                            <p className='md:text-3xl texl-xl font-bold'>
                                <span>4.5</span>/5
                            </p>
                            <p className='text-sm text-white-100'>
                                2000+ has tasted it.
                            </p>
                        </div>
                    </div>
                </div>
                {/* Subcontent End */}
            </div>
            <div className='top-grid'>
                <div className="md:col-span-3">
                    <div className="noisy" />
                    <img src="/images/abt1.png" alt="grid-img-1" />
                </div>
                <div className="md:col-span-6">
                    <div className="noisy" />
                    <img src="/images/abt2.png" alt="grid-img-2" />
                </div>
                <div className="md:col-span-3">
                    <div className="noisy" />
                    <img src="/images/abt5.png" alt="grid-img-5" />
                </div>
            </div>
            <div className="bottom-grid">
                <div className="md:col-span-8">
                    <div className="noisy" />
                    <img src="/images/abt3.png" alt="grid-img-3" />
                </div>
                <div className="md:col-span-4">
                    <div className="noisy" />
                    <img src="/images/abt4.png" alt="grid-img-4" />
                </div>
            </div>
        </div>
    )
}

export default About