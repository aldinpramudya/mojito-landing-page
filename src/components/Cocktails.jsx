import React from 'react'
import { cocktailLists, mockTailLists } from '../../constants'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react'
import { useRef } from 'react';

const Cocktails = () => {
    // Popular Cocktail
    const popularScrollRef = useRef();
    // Loved Cocktail
    const lovedScrollRef = useRef();

    useGSAP(() => {
        const popularItems = gsap.utils.toArray(popularScrollRef.current.children);
        const lovedItems = gsap.utils.toArray(lovedScrollRef.current.children);

        // Animation Popular Cocktails
        popularItems.forEach((item) => {
            gsap.from(item, {
                x: -100,
                opacity: 0,
                duration: 0.5,
                scrollTrigger: {
                    trigger: item,
                    start: 'center bottom',
                    end: 'top center',
                    scrub: true,
                }
            })
        });

        // Animation Loved Cocktails
        lovedItems.forEach((item) => {
            gsap.from(item, {
                x: 100,
                opacity: 0,
                duration: 0.5,
                scrollTrigger: {
                    trigger: item,
                    start: 'center bottom',
                    end: 'top center',
                    scrub: true,
                }
            })
        })

        const parallaxTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#cocktails',
                start: 'top 30%',
                end: 'bottom 80%',
                scrub: true,
            }
        })

        parallaxTimeline
            .from('#c-left-leaf', {
                x: -100, y: 100,
            })
            .from('#c-right-leaf', {
                x: 100, y: 100,
            }, 0)
    })

    return (
        <section id='cocktails' className='noisy'>
            <img src="/images/cocktail-left-leaf.png" alt="l-leaf" id='c-left-leaf' />
            <img src="/images/cocktail-right-leaf.png" alt="r-leaf" id='c-right-leaf' />

            <div className="list">
                <div className="popular" ref={popularScrollRef}>
                    <h2>Most Popular Cocktails :</h2>
                    <ul>
                        {cocktailLists.map((drink) => (
                            <li key={drink.name}>
                                <div className="md:me-28">
                                    <h3>{drink.name}</h3>
                                    <p>{drink.country} | {drink.detail}</p>
                                </div>
                                <span>- {drink.price}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="loved" ref={lovedScrollRef}>
                    <h2>Most Loved Mocktails :</h2>
                    <ul>
                        {mockTailLists.map((drink) => (
                            <li key={drink.name}>
                                <div className="md:me-28">
                                    <h3>{drink.name}</h3>
                                    <p>{drink.country} | {drink.detail}</p>
                                </div>
                                <span>- {drink.price}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Cocktails