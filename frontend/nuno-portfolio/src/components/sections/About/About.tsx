import React from 'react';
import { Section } from '@/components/common';
import { SiLinux, SiAnsible, SiJenkins, SiDocker, SiKubernetes, SiGit } from 'react-icons/si';
import './About.css'; // Assuming css stays or moves? I need to check where css is.

const About: React.FC = () => {
    return (
        <Section id="about" title="À propos">
            <div className="about-content">
                <div className="about-text">
                    <p>
                        Passionné par l'administration système et le DevOps, j'aime construire des systèmes utiles aux entreprises.
                        Mon objectif est de créer des systèmes fiables, sécurisés et performants.
                    </p>
                    <p>
                        J'ai commencé mon parcours en explorant Linux et en montant mes propres serveurs à la main, apportant de plus en plus d'outils
                        pour automatiser mes tâches quotidiennes, comme par exemple Ansible pour la gestion de configuration, Jenkins pour les déploiements CI/CD.
                    </p>
                    <p>
                        Je m'intéresse également à la sécurité des réseaux et à la virtualisation, notamment avec Docker et Kubernetes (en K3s), ayant fait des projets
                        sur Proxmox VE en virtualisant des serveurs et des conteneurs.
                    </p>
                    <p>
                        Aujourd'hui, je me spécialise dans l'automatisation, la conteneurisation et la virtualisation.
                    </p>
                </div>

                <div className="tech-stack-icons">
                    <div className="tech-icon-wrapper" title="Linux">
                        <SiLinux className="tech-icon" />
                        <span>Linux</span>
                    </div>
                    <div className="tech-icon-wrapper" title="Docker">
                        <SiDocker className="tech-icon" />
                        <span>Docker</span>
                    </div>
                    <div className="tech-icon-wrapper" title="Kubernetes">
                        <SiKubernetes className="tech-icon" />
                        <span>K8s</span>
                    </div>
                    <div className="tech-icon-wrapper" title="Ansible">
                        <SiAnsible className="tech-icon" />
                        <span>Ansible</span>
                    </div>
                    <div className="tech-icon-wrapper" title="Jenkins">
                        <SiJenkins className="tech-icon" />
                        <span>Jenkins</span>
                    </div>
                    {/* <div className="tech-icon-wrapper" title="Terraform">
                        <SiTerraform className="tech-icon" />
                        <span>Terraform</span>
                    </div> */}
                    <div className="tech-icon-wrapper" title="Git">
                        <SiGit className="tech-icon" />
                        <span>Git</span>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default About;
