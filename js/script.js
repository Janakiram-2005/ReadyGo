document.addEventListener('DOMContentLoaded', () => {

  // --- Dashboard Tab Switching Logic ---
  const tabContainer = document.querySelector('.dashboard__nav');

  // Only run this code if we are on a dashboard page
  if (tabContainer) {
    // Find the initially active tab from HTML and show its content
    const initialActiveTab = tabContainer.querySelector('.nav-item.active');
    if (initialActiveTab) {
      const initialTabId = initialActiveTab.getAttribute('data-tab');
      const initialContent = document.getElementById(initialTabId);
      if (initialContent) {
        initialContent.classList.add('active');
      }
    }

    tabContainer.addEventListener('click', (e) => {
      // Find the clicked nav-item, handling clicks on icon or text
      const clickedTab = e.target.closest('.nav-item');

      if (clickedTab && !clickedTab.classList.contains('logout')) {
        e.preventDefault(); // Prevent default anchor link behavior

        // Get the ID of the content to show from the data-tab attribute
        const tabId = clickedTab.getAttribute('data-tab');
        const tabContentToShow = document.getElementById(tabId);

        // Remove 'active' class from all tabs and content panes
        tabContainer.querySelectorAll('.nav-item').forEach(tab => {
          tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(content => {
          content.classList.remove('active');
        });

        // Add 'active' to the clicked tab and corresponding content
        clickedTab.classList.add('active');
        if (tabContentToShow) {
          tabContentToShow.classList.add('active');
        }
      }
    });
  }

});