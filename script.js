// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initMemberButtons();
    initContactForm();
    initSkillAnimations();
    initScrollEffects();
});

// 导航功能
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    // 移动端菜单切换
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // 点击导航链接后关闭移动端菜单
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'white';
            navbar.style.backdropFilter = 'none';
        }
    });
}

// 成员按钮功能
function initMemberButtons() {
    const memberButtons = document.querySelectorAll('.member-btn');
    const modal = document.getElementById('memberModal');
    const closeBtn = document.querySelector('.close');
    
    // 成员数据
    const memberData = {
        member1: {
            name: 'Li Yuhan',
            role: 'Group Leader',
            bio: 'A patient and learning capable member.',
            interests: ['Dance', 'Play badminton', 'Do crafts'],
            email: 's255389@hsu.edu.hk'
        },
        member2: {
            name: 'Luo Huijun',
            role: 'Group Member',
            bio: 'A passionate and cooperative team member.',
            interests: ['Listen to music', 'See a film', 'Play games'],
            email: 's255392@hsu.edu.hk'
        }
    };

    // 成员按钮点击事件
    memberButtons.forEach(button => {
        button.addEventListener('click', function() {
            const memberId = this.getAttribute('data-member');
            const member = memberData[memberId];
            
            if (member) {
                showMemberModal(member);
            }
        });
    });
    
    // 关闭模态框
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // 显示成员模态框
    function showMemberModal(member) {
        const modalBody = document.getElementById('modalBody');
        
        modalBody.innerHTML = `
            <h2>${member.name}</h2>
            <p class="member-role">${member.role}</p>
            <p class="member-bio">${member.bio}</p>
            
            <div class="modal-details">
                <div class="detail-section">
                    <h3>技能</h3>
                    
                </div>
                
                <div class="detail-section">
                    <h3>兴趣</h3>
                    <div class="interests-list">
                        ${member.interests.map(interest => `<span class="interest-tag">${interest}</span>`).join('')}
                    </div>
                </div>
                
                <div class="detail-section">
                    <h3>联系方式</h3>
                    <p>邮箱: ${member.email}</p>
                </div>
            </div>
        `;
        
        document.getElementById('memberModal').style.display = 'block';
    }
}
// 联系表单功能
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            // 简单验证
            if (!formData.name || !formData.email || !formData.message) {
                alert('请填写所有字段');
                return;
            }
            
            // 模拟表单提交
            console.log('表单提交:', formData);
            alert('感谢您的留言！我们会尽快回复。');
            
            // 重置表单
            contactForm.reset();
        });
    }
}

// 技能动画
function initSkillAnimations() {
    const skillProgresses = document.querySelectorAll('.skill-progress');
    
    // 当技能部分进入视口时触发动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillProgresses.forEach(progress => {
                    const level = progress.getAttribute('data-level');
                    progress.style.width = level + '%';
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}

// 滚动效果
function initScrollEffects() {
    // 探索团队按钮
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function() {
            document.getElementById('about').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }
    
    // 导航链接平滑滚动
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 添加一些简单的样式到模态框
const modalStyles = `
    .modal-details {
        margin-top: 1.5rem;
    }
    
    .detail-section {
        margin-bottom: 1.5rem;
    }
    
    .detail-section h3 {
        color: var(--secondary-color);
        margin-bottom: 0.5rem;
    }
    
    .skills-list, .interests-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }
    
    .skill-tag {
        background-color: var(--primary-color);
        color: white;
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 0.9rem;
    }
`;

// 将样式添加到页面
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);