// ========================================
// CV Generator — Themed + ATS PDF
// ========================================

class CVGenerator {
    constructor() {
        this.flavor = new URLSearchParams(window.location.search).get('ref') || 'default';
        if (!CV_DATA.flavors[this.flavor]) this.flavor = 'default';
        this.flavorData = CV_DATA.flavors[this.flavor];
    }

    // ── Themed PDF ──────────────────────────
    generateThemedPDF() {
        var wrapper = document.createElement('div');
        wrapper.innerHTML = this._buildThemedHTML();
        document.body.appendChild(wrapper);
        var target = wrapper.firstElementChild;

        html2pdf(target, {
            margin: [8, 10, 8, 10],
            filename: this.flavorData.filename + '_CV.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
            pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
        }).then(function() {
            document.body.removeChild(wrapper);
        });
    }

    _buildThemedHTML() {
        const d = CV_DATA;
        const f = this.flavorData;

        return `<div style="width:190mm; font-family:'Inter',Arial,sans-serif; color:#e2e8f0; background:#0a0f1a; font-size:10px;">
            <!-- Header -->
            <div style="background:linear-gradient(135deg,#0a1628,#1a1040); padding:24px 28px 18px; border-bottom:3px solid #3b82f6; page-break-inside:avoid;">
                <h1 style="font-size:24px; font-weight:800; margin:0 0 3px; color:#fff;">
                    ${d.name}
                </h1>
                <p style="font-size:13px; color:#818cf8; margin:0 0 8px; font-weight:600;">
                    ${f.title}
                </p>
                <div style="display:flex; gap:16px; font-size:10px; color:#94a3b8; flex-wrap:wrap;">
                    <span>📧 ${d.contact.email}</span>
                    <span>📱 ${d.contact.phone}</span>
                    <span>📍 ${d.contact.location}</span>
                </div>
            </div>
            <!-- Summary -->
            <div style="padding:12px 28px; background:linear-gradient(135deg,rgba(59,130,246,0.08),rgba(139,92,246,0.05)); page-break-inside:avoid;">
                <p style="font-size:10px; line-height:1.6; margin:0; color:#cbd5e1;">
                    ${f.summary}
                </p>
            </div>
            <!-- Skills -->
            <div style="padding:14px 28px 10px; page-break-inside:avoid;">
                <h2 style="font-size:12px; color:#818cf8; text-transform:uppercase; letter-spacing:2px; margin:0 0 10px; border-bottom:1px solid #1e293b; padding-bottom:6px;">
                    Technical Skills
                </h2>
                ${this._buildThemedSkills()}
            </div>
            <!-- Experience -->
            <div style="padding:8px 28px 10px; page-break-inside:avoid;">
                <h2 style="font-size:12px; color:#818cf8; text-transform:uppercase; letter-spacing:2px; margin:0 0 10px; border-bottom:1px solid #1e293b; padding-bottom:6px;">
                    Work Experience
                </h2>
                ${this._buildThemedExperience()}
            </div>
            <!-- Projects -->
            <div style="padding:8px 28px 10px; page-break-inside:avoid;">
                <h2 style="font-size:12px; color:#818cf8; text-transform:uppercase; letter-spacing:2px; margin:0 0 10px; border-bottom:1px solid #1e293b; padding-bottom:6px;">
                    Key Projects
                </h2>
                ${this._buildThemedProjects()}
            </div>
            <!-- Education -->
            <div style="padding:8px 28px 10px; page-break-inside:avoid;">
                <h2 style="font-size:12px; color:#818cf8; text-transform:uppercase; letter-spacing:2px; margin:0 0 10px; border-bottom:1px solid #1e293b; padding-bottom:6px;">
                    Education
                </h2>
                ${this._buildThemedEducation()}
            </div>
            <!-- Certifications & Languages -->
            <div style="padding:8px 28px 20px; display:flex; gap:28px; page-break-inside:avoid;">
                <div style="flex:1;">
                    <h2 style="font-size:12px; color:#818cf8; text-transform:uppercase; letter-spacing:2px; margin:0 0 8px; border-bottom:1px solid #1e293b; padding-bottom:6px;">
                        Certifications
                    </h2>
                    ${d.certifications.map(c => `<p style="font-size:10px; color:#cbd5e1; margin:0 0 3px;">• ${c}</p>`).join('')}
                </div>
                <div style="width:140px;">
                    <h2 style="font-size:12px; color:#818cf8; text-transform:uppercase; letter-spacing:2px; margin:0 0 8px; border-bottom:1px solid #1e293b; padding-bottom:6px;">
                        Languages
                    </h2>
                    ${d.languages.map(l => `<p style="font-size:10px; color:#cbd5e1; margin:0 0 3px;">• ${l.name} (${l.level})</p>`).join('')}
                </div>
            </div>
        </div>`;
    }

    _buildThemedSkills() {
        const order = this.flavorData.skillOrder;
        return `<div style="display:flex; flex-wrap:wrap; gap:6px;">
            ${order.map(key => {
                const skill = CV_DATA.skills[key];
                if (!skill) return '';
                return `<div style="flex:1; min-width:120px; background:rgba(30,41,59,0.6); border:1px solid #1e293b; border-radius:6px; padding:8px;">
                    <p style="font-size:10px; font-weight:700; color:#e2e8f0; margin:0 0 4px;">${skill.name}</p>
                    <p style="font-size:9px; color:#94a3b8; margin:0; line-height:1.5;">
                        ${skill.items.join(' · ')}
                    </p>
                </div>`;
            }).join('')}
        </div>`;
    }

    _buildThemedExperience() {
        return CV_DATA.experience.map(exp => `
            <div style="margin-bottom:10px;">
                <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:3px;">
                    <h3 style="font-size:11px; font-weight:700; color:#e2e8f0; margin:0;">${exp.title}</h3>
                    <span style="font-size:9px; color:#818cf8; white-space:nowrap;">${exp.period}</span>
                </div>
                <p style="font-size:10px; color:#94a3b8; margin:0 0 6px;">${exp.company} | ${exp.location}</p>
                ${exp.bullets.map(b => `<p style="font-size:10px; color:#cbd5e1; margin:0 0 2px; padding-left:10px;">▸ ${b}</p>`).join('')}
                <div style="display:flex; flex-wrap:wrap; gap:3px; margin-top:6px;">
                    ${exp.tags.map(t => `<span style="font-size:8px; padding:2px 6px; border-radius:3px; background:rgba(59,130,246,0.15); color:#818cf8; border:1px solid rgba(59,130,246,0.2);">${t}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    _buildThemedProjects() {
        return CV_DATA.projects.map(p => `
            <div style="margin-bottom:8px; padding:8px; background:rgba(30,41,59,0.4); border:1px solid #1e293b; border-radius:6px; page-break-inside:avoid;">
                <h3 style="font-size:11px; font-weight:700; color:#e2e8f0; margin:0 0 3px;">${p.name}</h3>
                <p style="font-size:9px; color:#94a3b8; margin:0 0 4px; line-height:1.4;">${p.description}</p>
                <div style="display:flex; flex-wrap:wrap; gap:3px;">
                    ${p.tags.map(t => `<span style="font-size:8px; padding:1px 5px; border-radius:3px; background:rgba(13,148,136,0.15); color:#5eead4; border:1px solid rgba(13,148,136,0.2);">${t}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    _buildThemedEducation() {
        return CV_DATA.education.map(e => `
            <div style="margin-bottom:6px; display:flex; justify-content:space-between; align-items:baseline;">
                <div>
                    <h3 style="font-size:11px; font-weight:600; color:#e2e8f0; margin:0;">${e.degree}</h3>
                    <p style="font-size:9px; color:#94a3b8; margin:1px 0 0;">${e.school}</p>
                </div>
                <span style="font-size:9px; color:#818cf8; white-space:nowrap;">${e.period}</span>
            </div>
        `).join('');
    }

    // ── ATS PDF ──────────────────────────────
    generateATSPDF() {
        var wrapper = document.createElement('div');
        wrapper.innerHTML = this._buildATSHTML();
        document.body.appendChild(wrapper);
        var target = wrapper.firstElementChild;

        html2pdf(target, {
            margin: [12, 15, 12, 15],
            filename: this.flavorData.filename + '_ATS_CV.pdf',
            image: { type: 'jpeg', quality: 0.95 },
            html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
            pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
        }).then(function() {
            document.body.removeChild(wrapper);
        });
    }

    _buildATSHTML() {
        const d = CV_DATA;
        const f = this.flavorData;

        return `<div style="width:180mm; font-family:Arial,Helvetica,sans-serif; color:#1a1a1a; background:#fff; line-height:1.5; font-size:11px;">
            <!-- Header -->
            <div style="text-align:center; margin-bottom:12px; page-break-inside:avoid;">
                <h1 style="font-size:20px; font-weight:bold; margin:0 0 2px; color:#000;">
                    ${d.name}
                </h1>
                <p style="font-size:12px; color:#333; margin:0 0 4px;">${f.title}</p>
                <p style="font-size:10px; color:#555; margin:0;">
                    ${d.contact.email} | ${d.contact.phone} | ${d.contact.location}
                </p>
            </div>
            <hr style="border:none; border-top:1px solid #ccc; margin:0 0 10px;">
            <!-- Professional Summary -->
            <div style="page-break-inside:avoid;">
                <h2 style="font-size:12px; font-weight:bold; text-transform:uppercase; color:#000; margin:0 0 4px; border-bottom:1px solid #ddd; padding-bottom:3px;">
                    Professional Summary
                </h2>
                <p style="font-size:10px; color:#333; margin:0 0 10px;">
                    ${f.summary}
                </p>
            </div>
            <!-- Technical Skills -->
            <div style="page-break-inside:avoid;">
                <h2 style="font-size:12px; font-weight:bold; text-transform:uppercase; color:#000; margin:0 0 4px; border-bottom:1px solid #ddd; padding-bottom:3px;">
                    Technical Skills
                </h2>
                ${this._buildATSSkills()}
            </div>
            <!-- Work Experience -->
            <div style="page-break-inside:avoid; margin-top:10px;">
                <h2 style="font-size:12px; font-weight:bold; text-transform:uppercase; color:#000; margin:0 0 4px; border-bottom:1px solid #ddd; padding-bottom:3px;">
                    Work Experience
                </h2>
                ${this._buildATSExperience()}
            </div>
            <!-- Key Projects -->
            <div style="page-break-inside:avoid; margin-top:10px;">
                <h2 style="font-size:12px; font-weight:bold; text-transform:uppercase; color:#000; margin:0 0 4px; border-bottom:1px solid #ddd; padding-bottom:3px;">
                    Key Projects
                </h2>
                ${this._buildATSProjects()}
            </div>
            <!-- Education -->
            <div style="page-break-inside:avoid; margin-top:10px;">
                <h2 style="font-size:12px; font-weight:bold; text-transform:uppercase; color:#000; margin:0 0 4px; border-bottom:1px solid #ddd; padding-bottom:3px;">
                    Education
                </h2>
                ${this._buildATSEducation()}
            </div>
            <!-- Certifications -->
            <div style="page-break-inside:avoid; margin-top:10px;">
                <h2 style="font-size:12px; font-weight:bold; text-transform:uppercase; color:#000; margin:0 0 4px; border-bottom:1px solid #ddd; padding-bottom:3px;">
                    Certifications
                </h2>
                ${d.certifications.map(c => `<p style="font-size:10px; color:#333; margin:0 0 2px;">• ${c}</p>`).join('')}
            </div>
            <!-- Languages -->
            <div style="page-break-inside:avoid; margin-top:10px;">
                <h2 style="font-size:12px; font-weight:bold; text-transform:uppercase; color:#000; margin:0 0 4px; border-bottom:1px solid #ddd; padding-bottom:3px;">
                    Languages
                </h2>
                ${d.languages.map(l => `<p style="font-size:10px; color:#333; margin:0 0 2px;">• ${l.name} — ${l.level}</p>`).join('')}
            </div>
        </div>`;
    }

    _buildATSSkills() {
        const order = this.flavorData.skillOrder;
        return order.map(key => {
            const skill = CV_DATA.skills[key];
            if (!skill) return '';
            return `<p style="font-size:10px; color:#333; margin:0 0 2px;">
                <strong>${skill.name}:</strong> ${skill.items.join(', ')}
            </p>`;
        }).join('');
    }

    _buildATSExperience() {
        return CV_DATA.experience.map(exp => `
            <div style="margin-bottom:8px;">
                <p style="font-size:11px; font-weight:bold; color:#000; margin:0;">
                    ${exp.title}
                </p>
                <p style="font-size:10px; color:#555; margin:0 0 3px;">
                    ${exp.company} | ${exp.location} | ${exp.period}
                </p>
                ${exp.bullets.map(b => `<p style="font-size:10px; color:#333; margin:0 0 1px; padding-left:10px;">• ${b}</p>`).join('')}
            </div>
        `).join('');
    }

    _buildATSProjects() {
        return CV_DATA.projects.map(p => `
            <div style="margin-bottom:6px; page-break-inside:avoid;">
                <p style="font-size:10px; font-weight:bold; color:#000; margin:0;">${p.name}</p>
                <p style="font-size:10px; color:#333; margin:0 0 1px;">${p.description}</p>
                <p style="font-size:9px; color:#555; margin:0;">Technologies: ${p.tags.join(', ')}</p>
            </div>
        `).join('');
    }

    _buildATSEducation() {
        return CV_DATA.education.map(e => `
            <div style="margin-bottom:4px; page-break-inside:avoid;">
                <p style="font-size:10px; color:#333; margin:0;">
                    <strong>${e.degree}</strong> — ${e.school} (${e.period})
                </p>
            </div>
        `).join('');
    }
}
