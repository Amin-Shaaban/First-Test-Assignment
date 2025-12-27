
document.addEventListener('DOMContentLoaded', function() {
  // ELEMENT SELECTORS
  const allCheckbox = document.querySelector('[data-checkbox="all-pages"]');
  const pageCheckboxes = document.querySelectorAll('[data-checkbox^="page"]');
  const doneButton = document.querySelector('.done-button');

  // "ALL PAGES" CHECKBOX HANDLER
  if (allCheckbox) {
    allCheckbox.addEventListener('change', function() {
      const isChecked = this.checked;
      
      // Update all page checkboxes to match "All pages" state
      pageCheckboxes.forEach(checkbox => {
        checkbox.checked = isChecked;
        checkbox.indeterminate = false;
      });
    });
  }

  // INDIVIDUAL PAGE CHECKBOX HANDLERS
  pageCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      updateAllPagesCheckbox();
    });
  });

  // UPDATE "ALL PAGES" CHECKBOX STATE
  function updateAllPagesCheckbox() {
    if (!allCheckbox) return;

    const checkedCount = Array.from(pageCheckboxes).filter(cb => cb.checked).length;
    const totalCount = pageCheckboxes.length;

    if (checkedCount === 0) {
      // No pages selected
      allCheckbox.checked = false;
      allCheckbox.indeterminate = false;
    } else if (checkedCount === totalCount) {
      // All pages selected
      allCheckbox.checked = true;
      allCheckbox.indeterminate = false;
    } else {
      // Some pages selected (indeterminate state)
      allCheckbox.checked = false;
      allCheckbox.indeterminate = true;
    }
  }

  // DONE BUTTON HANDLER
  if (doneButton) {
    doneButton.addEventListener('click', function() {
      const checkedItems = [];

      // Collect checked items
      if (allCheckbox && allCheckbox.checked) {
        checkedItems.push('All pages');
      }

      pageCheckboxes.forEach((checkbox, index) => {
        if (checkbox.checked) {
          checkedItems.push(`Page ${index + 1}`);
        }
      });

      // Log selected items
      console.log('Selected items:', checkedItems);

      // Display alert (can be replaced with custom functionality)
      alert('Done button clicked! Selected: ' + 
            (checkedItems.length > 0 ? checkedItems.join(', ') : 'None'));

    });
  }
});
