const textArea = document.getElementById('postText');
const posts = document.getElementById('posts');
const publish = document.getElementById('publish');
const search = document.getElementById('search');

function wirePost(article) {
  const like = article.querySelector('.like');
  if (like) like.addEventListener('click', () => {
    like.classList.toggle('liked');
    like.innerHTML = like.classList.contains('liked') ? '♥ <span>أعجبني</span>' : '♡ <span>إعجاب</span>';
  });
  const comment = article.querySelector('.comment');
  if (comment) comment.addEventListener('click', () => alert('ميزة التعليقات ستُضاف في المرحلة التالية.'));
  const share = article.querySelector('.share');
  if (share) share.addEventListener('click', async () => {
    const content = article.innerText;
    if (navigator.share) { try { await navigator.share({title:'WESLA | وصلة', text:content}); } catch(e) {} }
    else alert('يمكنك مشاركة وصلة مع أصدقائك قريباً.');
  });
}
document.querySelectorAll('.post').forEach(wirePost);

publish.addEventListener('click', () => {
  const value = textArea.value.trim();
  if (!value) { alert('اكتب شيئاً قبل النشر.'); return; }
  const article = document.createElement('article');
  article.className = 'post card';
  const head = document.createElement('div');
  head.className = 'post-head';
  head.innerHTML = '<div class="avatar">م</div><div class="person"><b>أنت</b><small>الآن · منشور تجريبي</small></div>';
  const paragraph = document.createElement('p');
  paragraph.textContent = value;
  const actions = document.createElement('div');
  actions.className = 'post-actions';
  actions.innerHTML = '<button class="like">♡ <span>إعجاب</span></button><button class="comment">◯ <span>تعليق</span></button><button class="share">↗ <span>مشاركة</span></button>';
  article.append(head, paragraph, actions);
  posts.prepend(article);
  wirePost(article);
  textArea.value = '';
});

search.addEventListener('input', () => {
  const term = search.value.trim().toLowerCase();
  document.querySelectorAll('.post').forEach(post => {
    post.style.display = post.innerText.toLowerCase().includes(term) ? '' : 'none';
  });
});
