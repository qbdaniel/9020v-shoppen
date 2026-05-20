/**
 * Functionality to add proper Tailwind classes to user-generated HTML
 */
document.addEventListener('DOMContentLoaded', function () {
  
  // Rules
  var elementRules = [
    ['p', ['leading-relaxed', 'mb-4']],
    ['h1', ['font-heading', 'text-h1', 'mt-8', 'mb-4']],
    ['h2', ['font-heading', 'text-h2', 'mt-8', 'mb-4']],
    ['h3', ['font-heading', 'text-h3', 'mt-8', 'mb-4']],
    ['h4', ['font-heading', 'text-h4', 'mt-8', 'mb-4']],
    ['h5', ['font-heading', 'text-h5', 'mt-8', 'mb-4']],
    ['h6', ['font-heading', 'text-h6', 'mt-8', 'mb-4']],
    ['ul', ['list-disc', 'list-inside', 'mb-4']],
    ['ol', ['list-decimal', 'list-inside', 'mb-4']],
    ['li', ['mb-2']],
    ['a', ['text-primary']],
  ];

  // Apply classes
  elementRules.forEach(function (rule) {
    var elements = document.querySelectorAll('.applyTailwindClasses ' + rule[0])
    elements.forEach(function (element) {
      element.classList.add(...rule[1])
    })
  })
})
