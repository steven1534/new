import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ServiceDetail from '@/components/training/ServiceDetail';
import Footer from '@/components/Footer';

const Training = () => {
  const services = [
    {
      title: '1 on 1 Private Instruction',
      icon: '⚾',
      whoItsFor:
        'Players of all ages looking to improve bat speed, contact quality, and power. Perfect for athletes struggling with consistency at the plate or wanting to develop advanced hitting mechanics.',
      whatWorkedOn: [
        'Building a Powerful Foundation',
        'Understanding Quality at Bats',
        'Baseball IQ & Game Awareness',
        'Situational hitting',
      ],
      parentsNotice:
        'Increased confidence at the plate, better contact rates, improved batting average, and more hard-hit balls. Players develop a consistent pre-swing routine and show better decision-making in at-bats.',
      sampleFlow: [
        'Hitting Mechanics Breakdown: stance and grip, load and stride, swing path and follow-through, balance and body positioning',
        'Contact Ability & Bat Control: ability to make consistent contact with the ball, hand-eye coordination tests',
        'Plate Discipline: ability to recognize balls vs. strikes, swing decisions on different pitch locations',
        'Situational Hitting: ability to hit to different fields (opposite field, pull side, center), ability to execute hit-and-run, sacrifice bunt, or situational hitting drills',
        'Video review and personalized homework (10 min)',
      ],
    },
    {
      title: 'PITCHING',
      icon: '🥎',
      whoItsFor:
        'Pitchers seeking velocity gains, command improvement, or injury prevention. Ideal for young pitchers learning fundamentals and experienced players refining their arsenal.',
      whatWorkedOn: [
        'Delivery mechanics and arm action',
        'Lower half engagement and momentum transfer',
        'Command and control development',
        'Pitch design and sequencing',
        'Arm care and injury prevention protocols',
        'Mental approach and game management',
      ],
      parentsNotice:
        'Improved velocity without strain, better command in the strike zone, reduced walks, and increased strikeouts. Players show enhanced durability and understanding of pitch selection.',
      sampleFlow: [
        'Dynamic warm-up and arm care routine (15 min)',
        'Mechanical drills (towel drill, step-through work) (15 min)',
        'Bullpen session with pitch-specific work (25 min)',
        'Situational practice (pitching from stretch, quick delivery) (15 min)',
        'Recovery protocols and session review (10 min)',
      ],
    },
    {
      title: 'DEFENSE',
      icon: '🧤',
      whoItsFor:
        'Position players wanting to improve footwork, hands, arm strength, and overall defensive reliability. Great for players transitioning to new positions or seeking to become elite defenders.',
      whatWorkedOn: [
        'Footwork patterns and positioning',
        'Glove work and soft hands development',
        'Quick release and throwing accuracy',
        'Reading and reacting to different ball flights',
        'Double play turns and relay throws',
        'Position-specific techniques',
      ],
      parentsNotice:
        'Fewer errors, faster reactions, cleaner transfers, and stronger, more accurate throws. Players display improved confidence fielding all types of grounders and fly balls.',
      sampleFlow: [
        'Movement prep and agility drills (10 min)',
        'Ground ball progression (slow rollers to hard hit) (20 min)',
        'Position-specific scenarios (15 min)',
        'Live fungoes with game-speed reps (20 min)',
        'Throwing program and cooldown (15 min)',
      ],
    },
    {
      title: 'BASEBALL IQ',
      icon: '🧠',
      whoItsFor:
        'Athletes who want to think the game at a higher level. Perfect for players preparing for competitive travel ball, high school, or college baseball where mental mistakes are costly.',
      whatWorkedOn: [
        'Situational awareness (outs, count, runners)',
        'Base running strategy and leads',
        'Pitcher-hitter matchups and tendencies',
        'Defensive positioning and shifts',
        'Reading pitchers and stealing signs ethically',
        'Game preparation and scouting reports',
      ],
      parentsNotice:
        'Smarter decisions on the bases, better anticipation on defense, and improved at-bat approaches. Players make fewer mental errors and consistently put themselves in position to succeed.',
      sampleFlow: [
        'Film study of recent games (15 min)',
        'Classroom session on game situations (20 min)',
        'On-field walkthroughs of scenarios (20 min)',
        'Live game simulation with decision-making focus (25 min)',
        'Debrief and weekly game plan creation (10 min)',
      ],
    },
    {
      title: 'MINDSET',
      icon: '💪',
      whoItsFor:
        'Players dealing with performance anxiety, slumps, or inconsistency. Essential for athletes preparing for high-pressure situations like playoffs, showcases, or college recruitment.',
      whatWorkedOn: [
        'Pre-game and between-pitch routines',
        'Failure management and short memory techniques',
        'Visualization and mental rehearsal',
        'Confidence building through process goals',
        'Pressure simulation training',
        'Communication and leadership development',
      ],
      parentsNotice:
        'Better composure in tough situations, quicker recovery from mistakes, and consistent effort regardless of results. Players show maturity and emotional control beyond their years.',
      sampleFlow: [
        'Breathing and centering exercises (10 min)',
        'Routine development and practice (15 min)',
        'Pressure drills with consequences (30 min)',
        'Guided visualization session (15 min)',
        'Goal setting and mental game journal review (10 min)',
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Training Services - Elite Baseball Development Programs</title>
        <meta
          name="description"
          content="Comprehensive baseball training covering hitting, pitching, defense, baseball IQ, and mindset. Personalized programs designed to translate practice into game-day success."
        />
      </Helmet>

      <div className="pt-24 pb-16">
        {/* Hero */}
        <section className="container mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-4">
              ELITE TRAINING
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-[#C9A961] to-[#4FC3F7] mx-auto mb-6"></div>
            <p className="text-xl text-[#4FC3F7] font-bold tracking-wide max-w-3xl mx-auto">
              COMPREHENSIVE PROGRAMS DESIGNED TO ELEVATE EVERY ASPECT OF YOUR
              GAME
            </p>
          </motion.div>
        </section>

        {/* Services */}
        <section className="container mx-auto px-4 space-y-12">
          {services.map((service, index) => (
            <ServiceDetail key={index} service={service} index={index} />
          ))}
        </section>

        {/* Call to Action */}
        <section className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-[#0F1F3A] to-[#0A1628] border-2 border-[#C9A961] rounded-lg p-12 text-center"
          >
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight">
              READY TO TAKE YOUR GAME TO THE NEXT LEVEL?
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Every athlete's journey is unique. Let's build a personalized
              training plan that addresses your specific goals and gets you
              game-ready.
            </p>
            <a
              href="/contact"
              className="inline-block bg-gradient-to-r from-[#C9A961] to-[#B8965C] text-[#0A1628] px-8 py-4 rounded-lg font-black text-lg tracking-wider hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              BOOK YOUR SESSION
            </a>
          </motion.div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default Training;
