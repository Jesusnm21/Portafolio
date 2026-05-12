import { SkillBar } from './ui/SkillBar';

export const Skills = () => {
  return (
    <section id="habilidades" className="max-w-7xl mx-auto px-10 py-24 relative z-10">
      <div className="text-center mb-16 anim-up">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Habilidades Técnicas</h2>
        <div className="w-16 h-1 bg-cyan-500 mx-auto mt-6 rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <div className="feature-card p-8 rounded-2xl anim-up delay-1">
          <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Lenguajes de Programación</h3>
          <div className="space-y-5">
            <SkillBar skillName="Python" percentage="95%" />
            <SkillBar skillName="JavaScript" percentage="90%" />
            <SkillBar skillName="SQL" percentage="90%" />
            <SkillBar skillName="php" percentage="85%" />
           
            <SkillBar skillName="Dart" percentage="85%" />
          </div>
        </div>

        <div className="feature-card p-8 rounded-2xl anim-up delay-2">
          <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Frontend</h3>
          <div className="space-y-5">
            <SkillBar skillName="React" percentage="90%" />
            <SkillBar skillName="Tailwind CSS" percentage="95%" />
            <SkillBar skillName="HTML5 / CSS3" percentage="95%" />
            
          </div>
        </div>

        <div className="feature-card p-8 rounded-2xl anim-up delay-3">
          <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Backend</h3>
          <div className="space-y-5">
            <SkillBar skillName="Flask" percentage="95%" />
            <SkillBar skillName="REST APIs" percentage="90%" />
            <SkillBar skillName="Microservicios" percentage="85%" />
            <SkillBar skillName="Spring Boot" percentage="80%" />
          </div>
        </div>

        <div className="feature-card p-8 rounded-2xl anim-up delay-4">
          <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Bases de Datos</h3>
          <div className="space-y-5">
            <SkillBar skillName="MySQL" percentage="90%" />
            <SkillBar skillName="MongoDB" percentage="85%" />
            <SkillBar skillName="Firebase" percentage="80%" />
           
          </div>
        </div>

        <div className="feature-card p-8 rounded-2xl anim-up delay-5">
          <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">DevOps & Cloud</h3>
          <div className="space-y-5">
            <SkillBar skillName="Docker" percentage="90%" />
            <SkillBar skillName="Nginx" percentage="85%" />
           
            <SkillBar skillName="AWS principios" percentage="80%" />
          </div>
        </div>

        <div className="feature-card p-8 rounded-2xl anim-up delay-6">
          <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">IA, Seg. & Mobile</h3>
          <div className="space-y-5">
            <SkillBar skillName="Flutter" percentage="90%" />
            <SkillBar skillName="Consumo e integracion de APIs AI" percentage="85%" />
            <SkillBar skillName="Machine Learning " percentage="80%" />
            <SkillBar skillName="Ciberseguridad principios" percentage="80%" />
          </div>
        </div>

      </div>
    </section>
  );
};