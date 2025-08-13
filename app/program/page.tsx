'use client';

import { useState } from 'react';
import { artists, schedule, stages, Performance } from '@/data/artists';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

type Day = 1 | 2 | 3;
type Stage = 'all' | Performance['stage'];

export default function ProgramPage() {
  const [selectedDay, setSelectedDay] = useState<Day>(1);
  const [selectedStage, setSelectedStage] = useState<Stage>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const { ref: headerRef, inView: headerInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Filter performances by selected day and stage
  const filteredPerformances = schedule.filter(performance => {
    const matchesDay = performance.day === selectedDay;
    const matchesStage = selectedStage === 'all' || performance.stage === selectedStage;
    const artist = artists.find(a => a.id === performance.artistId);
    const matchesSearch = artist?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        artist?.genre.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesDay && matchesStage && (searchQuery === '' || matchesSearch);
  });

  // Group performances by stage
  const performancesByStage = filteredPerformances.reduce<Record<string, typeof filteredPerformances>>((acc, performance) => {
    if (!acc[performance.stage]) {
      acc[performance.stage] = [];
    }
    acc[performance.stage].push(performance);
    return acc;
  }, {});

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: headerInView ? 1 : 0, y: headerInView ? 0 : 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">Program</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Fedezd fel a fesztivál teljes programját és ne hagyd ki a kedvenc előadóidat!
          </p>
        </motion.div>

        {/* Day Selector */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          {[1, 2, 3].map((day) => (
            <motion.button
              key={day}
              variants={item}
              onClick={() => setSelectedDay(day as Day)}
              className={`px-6 py-3 rounded-full font-bold transition-colors ${
                selectedDay === day
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'bg-gray-900 text-gray-300 hover:bg-gray-800'
              }`}
            >
              {day}. Nap
            </motion.button>
          ))}
        </motion.div>

        {/* Stage Filter */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          <motion.button
            variants={item}
            onClick={() => setSelectedStage('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedStage === 'all'
                ? 'bg-white text-black'
                : 'bg-gray-900 text-gray-300 hover:bg-gray-800'
            }`}
          >
            Összes színpad
          </motion.button>
          {stages.map((stage) => (
            <motion.button
              key={stage.id}
              variants={item}
              onClick={() => setSelectedStage(stage.id as Performance['stage'])}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedStage === stage.id
                  ? `${stage.color} text-white`
                  : 'bg-gray-900 text-gray-300 hover:bg-gray-800'
              }`}
            >
              {stage.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Search */}
        <motion.div 
          variants={item}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Keresés előadó vagy műfaj szerint..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 text-white px-6 py-4 rounded-full border border-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <svg
              className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </motion.div>

        {/* Schedule */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {stages.map((stage) => {
            const stagePerformances = performancesByStage[stage.id] || [];
            
            if (selectedStage !== 'all' && selectedStage !== stage.id) return null;
            if (stagePerformances.length === 0) return null;
            
            return (
              <motion.div 
                key={stage.id}
                variants={item}
                className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800"
              >
                <div className={`${stage.color} px-6 py-4`}>
                  <h3 className="text-xl font-bold text-white">{stage.name}</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {stagePerformances
                      .sort((a, b) => a.startTime.localeCompare(b.startTime))
                      .map((performance) => {
                        const artist = artists.find(a => a.id === performance.artistId);
                        if (!artist) return null;
                        
                        return (
                          <div 
                            key={performance.id}
                            className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-bold text-lg">{artist.name}</h4>
                                <p className="text-gray-400 text-sm">{artist.genre}</p>
                              </div>
                              <div className="text-right">
                                <div className="font-mono font-bold">
                                  {performance.startTime} - {performance.endTime}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {Object.keys(performancesByStage).length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-xl text-gray-400">Nincs találat a kiválasztott szűrőkkel.</p>
            <button 
              onClick={() => {
                setSelectedDay(1);
                setSelectedStage('all');
                setSearchQuery('');
              }}
              className="mt-4 text-purple-400 hover:text-purple-300 transition-colors"
            >
              Szűrők törlése
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
