const posts = [
    { id: 1, title: 'The Future of Web Design', excerpt: 'Exploring modern design trends and what they mean for the web.', fullContent: 'Web design is evolving rapidly with new technologies and user expectations. From dark mode to micro-interactions, designers are pushing boundaries to create immersive experiences. The future holds exciting possibilities with AI-assisted design and voice interfaces becoming mainstream.', emoji: '🎨', date: 'Nov 12, 2025', category: 'Design', tags: ['UI/UX', 'Trends', 'Inspiration'], likes: 234, comments: 45, readTime: '5 min' },
    { id: 2, title: 'JavaScript Best Practices', excerpt: 'Essential tips for writing clean, maintainable code.', fullContent: 'Writing clean JavaScript is an art. Use meaningful variable names, keep functions small and focused, embrace modern ES6+ features, and always handle errors gracefully. Remember: code is read more than it is written, so prioritize readability and maintainability.', emoji: '💻', date: 'Nov 10, 2025', category: 'Development', tags: ['JavaScript', 'Coding', 'Tips'], likes: 189, comments: 67, readTime: '7 min' },
    { id: 3, title: 'CSS Grid Mastery', excerpt: 'Learn how to create complex layouts with ease.', fullContent: 'CSS Grid revolutionized web layouts. Master the basics of grid-template-columns, grid-template-rows, and gap properties. Learn about auto-fit vs auto-fill, and discover how named grid lines can simplify your layouts. Practice with real-world examples to build confidence.', emoji: '📐', date: 'Nov 8, 2025', category: 'Development', tags: ['CSS', 'Layout', 'Tutorial'], likes: 456, comments: 89, readTime: '10 min' },
    { id: 4, title: 'React Performance Tips', excerpt: 'Optimize your React apps for blazing fast performance.', fullContent: 'Performance optimization in React is crucial for great UX. Use React.memo for expensive components, leverage useCallback and useMemo wisely, implement code splitting with lazy loading, and monitor your bundle size. Remember: premature optimization is the root of all evil, measure first!', emoji: '⚡', date: 'Nov 5, 2025', category: 'Development', tags: ['React', 'Performance', 'Optimization'], likes: 567, comments: 123, readTime: '8 min' },
    { id: 5, title: 'UI/UX Principles', excerpt: 'Creating user experiences that delight and engage.', fullContent: 'Great UX starts with understanding your users. Conduct user research, create personas, and map user journeys. Follow principles like clarity, consistency, and feedback. Test early and often. Remember: you are not your user. Embrace accessibility and inclusive design.', emoji: '🎯', date: 'Nov 3, 2025', category: 'Design', tags: ['UX', 'Design', 'User Research'], likes: 345, comments: 78, readTime: '6 min' },
    { id: 6, title: 'Mobile-First Design', excerpt: 'Why mobile-first approach is crucial in 2025.', fullContent: 'Mobile traffic has surpassed desktop, making mobile-first design essential. Start with mobile constraints, then progressively enhance for larger screens. Focus on touch targets, readable fonts, and fast loading times. Test on real devices and various network conditions.', emoji: '📱', date: 'Nov 1, 2025', category: 'Design', tags: ['Mobile', 'Responsive', 'Web Design'], likes: 423, comments: 92, readTime: '5 min' },
    { id: 7, title: 'TypeScript Benefits', excerpt: 'Why TypeScript is changing the game for large applications.', fullContent: 'TypeScript adds static typing to JavaScript, catching errors at compile time. It improves IDE support with better autocomplete and refactoring. While there is a learning curve, the long-term benefits in code quality and maintainability are worth it for team projects.', emoji: '🔷', date: 'Oct 28, 2025', category: 'Development', tags: ['TypeScript', 'JavaScript', 'Tools'], likes: 298, comments: 54, readTime: '7 min' },
    { id: 8, title: 'Design Systems 101', excerpt: 'Building consistent interfaces across products.', fullContent: 'Design systems ensure consistency and speed up development. Start with foundations like colors, typography, and spacing. Create reusable components with clear documentation. Maintain a component library and establish governance processes. Tools like Figma and Storybook can help.', emoji: '🎨', date: 'Oct 25, 2025', category: 'Design', tags: ['Design System', 'Components', 'Consistency'], likes: 512, comments: 87, readTime: '9 min' },
    { id: 9, title: 'API Design Best Practices', excerpt: 'Creating RESTful APIs that developers love.', fullContent: 'Good API design is about developer experience. Use consistent naming, proper HTTP methods, meaningful status codes, and versioning. Document everything clearly. Provide code examples and SDKs. Consider GraphQL for complex data requirements. Always think about backward compatibility.', emoji: '🔌', date: 'Oct 22, 2025', category: 'Development', tags: ['API', 'Backend', 'Best Practices'], likes: 387, comments: 76, readTime: '8 min' },
    { id: 10, title: 'Productivity Hacks', excerpt: 'Boost your coding productivity with these tips.', fullContent: 'Productivity is about working smarter. Use keyboard shortcuts, automate repetitive tasks, leverage AI coding assistants, and take regular breaks. The Pomodoro Technique works wonders. Keep a distraction-free environment and tackle hard problems when your energy is highest.', emoji: '🚀', date: 'Oct 19, 2025', category: 'Lifestyle', tags: ['Productivity', 'Tips', 'Workflow'], likes: 678, comments: 134, readTime: '5 min' },
    { id: 11, title: 'Freelancing Guide', excerpt: 'Everything you need to know about freelance development.', fullContent: 'Freelancing offers freedom but requires discipline. Set clear boundaries, price your work properly, maintain a professional portfolio, and never stop networking. Use contracts always, manage finances wisely, and keep learning. Build passive income streams and save for slow periods.', emoji: '💼', date: 'Oct 16, 2025', category: 'Business', tags: ['Freelancing', 'Career', 'Money'], likes: 445, comments: 98, readTime: '11 min' },
    { id: 12, title: 'Web Accessibility', excerpt: 'Making the web inclusive for everyone.', fullContent: 'Accessibility is not optional. Use semantic HTML, provide alt text for images, ensure keyboard navigation works, maintain sufficient color contrast, and test with screen readers. Follow WCAG guidelines. Remember: accessible design benefits everyone, not just users with disabilities.', emoji: '♿', date: 'Oct 13, 2025', category: 'Development', tags: ['Accessibility', 'WCAG', 'Inclusive'], likes: 523, comments: 112, readTime: '9 min' },
    { id: 13, title: 'AI in Web Development', excerpt: 'How AI is transforming the way we build websites.', fullContent: 'AI is revolutionizing web development. From code generation with GitHub Copilot to automated testing and design assistance, AI tools are becoming indispensable. Learn to work with AI as a collaborator. The future developer augments their skills with AI, not replaced by it.', emoji: '🤖', date: 'Oct 10, 2025', category: 'Tech', tags: ['AI', 'Future', 'Tools'], likes: 789, comments: 156, readTime: '8 min' },
    { id: 14, title: 'Remote Work Tips', excerpt: 'Thriving as a remote developer in 2025.', fullContent: 'Remote work is the new normal. Create a dedicated workspace, establish routines, communicate proactively, and use the right tools. Balance async and sync work, respect time zones, and maintain work-life boundaries. Stay connected with your team through virtual coffee chats and social events.', emoji: '🏠', date: 'Oct 7, 2025', category: 'Lifestyle', tags: ['Remote', 'Work', 'Tips'], likes: 612, comments: 145, readTime: '6 min' }
];

const grid = document.getElementById('postsGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const noResults = document.getElementById('noResults');
const modal = document.getElementById('postModal');

let filteredPosts = [...posts];
let currentCategory = 'all';
let likedPosts = new Set(JSON.parse(localStorage.getItem('likedPosts') || '[]'));

function renderPosts() {
    grid.innerHTML = '';
    
    if (filteredPosts.length === 0) {
        noResults.classList.add('show');
        return;
    }
    
    noResults.classList.remove('show');
    
    filteredPosts.forEach((post, index) => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.transform = 'translateY(20px)';
        
        const isLiked = likedPosts.has(post.id);
        
        card.innerHTML = `
            <div class="post-image">${post.emoji}</div>
            <div class="post-content">
                <span class="post-category">${post.category}</span>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-tags">
                    ${post.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                </div>
                <div class="post-meta">
                    <span class="post-date">${post.date}</span>
                    <div class="post-stats">
                        <span class="stat ${isLiked ? 'liked' : ''}">
                            <i class="fas fa-heart"></i>
                            ${post.likes}
                        </span>
                        <span class="stat">
                            <i class="fas fa-comment"></i>
                            ${post.comments}
                        </span>
                    </div>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => openModal(post));
        grid.appendChild(card);
    });
}

function openModal(post) {
    const isLiked = likedPosts.has(post.id);
    
    document.getElementById('modalEmoji').textContent = post.emoji;
    document.getElementById('modalTitle').textContent = post.title;
    document.getElementById('modalDate').textContent = post.date;
    document.getElementById('modalReadTime').textContent = post.readTime + ' read';
    document.getElementById('modalTags').innerHTML = post.tags.map(tag => 
        `<span class="tag">#${tag}</span>`
    ).join('');
    document.getElementById('modalBody').textContent = post.fullContent;
    document.getElementById('modalLikeCount').textContent = post.likes;
    document.getElementById('modalCommentCount').textContent = post.comments;
    
    const likeBtn = document.getElementById('modalLike');
    if (isLiked) {
        likeBtn.classList.add('liked');
    } else {
        likeBtn.classList.remove('liked');
    }
    
    likeBtn.onclick = () => toggleLike(post.id);
    
    document.getElementById('modalComment').onclick = () => {
        alert('Comment feature coming soon! 💬');
    };
    
    document.querySelector('.share-btn').onclick = () => {
        if (navigator.share) {
            navigator.share({ title: post.title, text: post.excerpt });
        } else {
            alert('Share link copied! 🔗');
        }
    };
    
    modal.classList.add('show');
}

function closeModal() {
    modal.classList.remove('show');
}

document.querySelector('.close-modal').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    if (likedPosts.has(postId)) {
        likedPosts.delete(postId);
        post.likes--;
    } else {
        likedPosts.add(postId);
        post.likes++;
    }
    
    localStorage.setItem('likedPosts', JSON.stringify([...likedPosts]));
    filterAndSort();
    
    const likeBtn = document.getElementById('modalLike');
    likeBtn.classList.toggle('liked');
    document.getElementById('modalLikeCount').textContent = post.likes;
}

function filterAndSort() {
    filteredPosts = posts.filter(post => {
        const matchesCategory = currentCategory === 'all' || post.category === currentCategory;
        const matchesSearch = searchInput.value === '' || 
            post.title.toLowerCase().includes(searchInput.value.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchInput.value.toLowerCase()) ||
            post.tags.some(tag => tag.toLowerCase().includes(searchInput.value.toLowerCase()));
        
        return matchesCategory && matchesSearch;
    });
    
    const sortBy = sortSelect.value;
    if (sortBy === 'popular') {
        filteredPosts.sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments));
    } else if (sortBy === 'mostLiked') {
        filteredPosts.sort((a, b) => b.likes - a.likes);
    } else {
        filteredPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    
    renderPosts();
}

searchInput.addEventListener('input', filterAndSort);
sortSelect.addEventListener('change', filterAndSort);

document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentCategory = this.dataset.category;
        filterAndSort();
    });
});

renderPosts();

console.log('✨ Blog loaded with ' + posts.length + ' amazing articles!');
