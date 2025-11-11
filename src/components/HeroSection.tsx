import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Star } from 'lucide-react';

export function HeroSection() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Vibrant Animated Mesh Gradient - NO YELLOW */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          className="absolute inset-0 opacity-90"
          style={{
            background: 'linear-gradient(125deg, #667eea 0%, #764ba2 25%, #2B86C5 50%, #00D4FF 75%, #667eea 100%)',
            backgroundSize: '400% 400%',
          }}
        />
        <motion.div
          animate={{
            backgroundPosition: ['100% 0%', '0% 100%'],
          }}
          transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          className="absolute inset-0 opacity-70"
          style={{
            background: 'linear-gradient(225deg, #a8edea 0%, #fed6e3 25%, #E943C4 50%, #6A3CE1 75%, #a8edea 100%)',
            backgroundSize: '400% 400%',
          }}
        />
      </div>

      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40"></div>

      {/* Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [Math.random() * window.innerHeight, -100],
              x: [0, (Math.random() - 0.5) * 200],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear',
            }}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
        <div className="text-center w-full py-20">
          
          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: 'spring', bounce: 0.5 }}
            className="inline-block mb-8"
          >
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(102,126,234,0.5)',
                  '0 0 60px rgba(109,213,237,0.8)',
                  '0 0 20px rgba(102,126,234,0.5)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xl px-6 py-3 rounded-full border border-white/30"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                <Star className="w-5 h-5 text-cyan-300 fill-cyan-300" />
              </motion.div>
              <span className="text-white">Fresh Insights Daily</span>
              <Sparkles className="w-4 h-4 text-white" />
            </motion.div>
          </motion.div>

          {/* Main Heading - Super Large */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl mb-6 leading-none px-4">
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="block text-white drop-shadow-2xl mb-4"
                style={{ textShadow: '0 0 40px rgba(255,255,255,0.5)' }}
              >
                Igniting Ideas
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="block text-white drop-shadow-2xl mb-2"
                style={{ textShadow: '0 0 40px rgba(255,255,255,0.5)' }}
              >
                for a
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.8, type: 'spring' }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-blue-200 to-purple-200"
                style={{ 
                  textShadow: '0 0 80px rgba(255,255,255,0.8)',
                  filter: 'drop-shadow(0 0 30px rgba(109,213,237,0.5))'
                }}
              >
                Better Tomorrow
              </motion.span>
            </h1>
          </motion.div>

          {/* Subtitle with Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="max-w-3xl mx-auto mb-12 px-4"
          >
            <div className="bg-white/15 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              <p className="text-white text-xl md:text-2xl leading-relaxed">
                DailyZest brings you fresh insights in <span className="text-cyan-300">technology</span>, <span className="text-blue-300">health</span>, and <span className="text-purple-300">lifestyle</span> — simple, useful, and inspiring.
              </p>
            </div>
          </motion.div>

          {/* CTA Buttons - Large & Bold */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4 mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 20px 60px rgba(255,255,255,0.3)',
                  '0 20px 80px rgba(255,255,255,0.5)',
                  '0 20px 60px rgba(255,255,255,0.3)',
                ]
              }}
              transition={{ 
                boxShadow: { duration: 2, repeat: Infinity },
                scale: { duration: 0.2 },
              }}
              className="group bg-white text-purple-600 px-12 py-5 rounded-full shadow-2xl text-xl flex items-center gap-3 hover:gap-5 transition-all"
            >
              <span>Start Exploring</span>
              <ArrowRight className="w-6 h-6 transition-all" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-xl text-white px-12 py-5 rounded-full border-2 border-white/40 hover:bg-white/20 hover:border-white/60 transition-all text-xl shadow-2xl"
            >
              About Us
            </motion.button>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto px-4"
          >
            {[
              { number: '1000+', label: 'Articles', color: 'from-cyan-500 to-blue-500' },
              { number: 'Daily', label: 'Updates', color: 'from-blue-500 to-indigo-500' },
              { number: 'Expert', label: 'Writers', color: 'from-indigo-500 to-purple-500' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.8, delay: 1.6 + index * 0.2, type: 'spring' }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-8 shadow-2xl"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  className={`text-5xl sm:text-6xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3`}
                >
                  {stat.number}
                </motion.div>
                <div className="text-white text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Shine Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-white/20 to-transparent backdrop-blur-sm"></div>
    </div>
  );
}