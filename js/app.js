// Sample Bible Data (You'll expand this later)
const bibleData = {
  genesis: {
      1: `
      1: Aadiyil Shrishtakarthavu veendumamarkkum bhoomiyum aakashavum shrishthiyayi.
      2: Bhoomi aakramavum shoonyavum, andhakaram dalaathinte mukhathilayirunnu; aathmaavu jalaathinte mukhathil chalichu.
      3: Daivam “Vellam unnallo!” ennu paranjeduthu; vellam unnatthu.
      4: Daivam vellatthinte nallathu kandu, vellavum andhakaramum thammil bhedappeduthi, vellatthinu “Pakal” ennu perukkunnu.
      5: Andhakaratthinu “Ratri” ennu perukkunnu. Muthal dinam aayi.
      6: Daivam “Aakashatthinu mukhathil oru koodaram undaakaan!” ennu paranjeduthu.
      7: Koodaram undaaki, jalaathinte chilar aathu mukhathilum, chilar aathu mukhathilum aayi.
      8: Aakashatthinu “Aakasham” ennu perukkunnu. Randaam dinam aayi.
      9: Daivam “Bhoomiyile jalam oarunna sthalathottu koottam eduthu, suchi bhoomi prathyakshappettaallo!” ennu paranjeduthu.
      10: Bhoomi “Vellam” ennu daivam perukkunnu. Daivam athu kandu nallathennu kandu.
      11: “Bhoomi thannil pachayum, phalam tharunna maramum, prabhuvinte vanne anussarichu vanne vithu tharunna maramum pookan!” ennu paranjeduthu.
      12: Bhoomi pacha, phalam tharunna maram, vithu tharunna maram undaakki. Daivam athu kandu nallathennu kandu.
      13: Moonnalam dinam aayi.
      14: Daivam “Aakashathil ulla vellatthinu randu valiya deepangalum, chilar jyothi deepangalum undaakaan!” ennu paranjeduthu.
      15: Athu pakalayum ratriyum bhedappeduthan, vellavum andhakaramum bhedappeduthan.
      16: Daivam randu valiya deepangalum, jyothi deepangalum undaakki.
      17: Aakashathil sthaapippaanaayi, bhoomiyil vellam eduppaanaayi.
      18: Pakalayum ratriyum bhedappeduthi, vellavum andhakaramum bhedappeduthi. Daivam athu kandu nallathennu kandu.
      19: Naalavam dinam aayi.
      20: “Jalangal jeevajalangalayi napolum, pakshikal aakashathil bhoomiyude mukhathil charkkumpol!” ennu daivam paranjeduthu.
      21: Daivam veliya jeevajalangalum, pakshikalum undaakki.
      22: Daivam avaye aasheeshanakkunnu: “Praavriddhiyakkan, jalangalil pravarthichu, pakshikal bhoomiyil pravarthichu!”
      23: Anjavam dinam aayi.
      24: “Bhoomi jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, jeevajeevanga, j......
          `
            }
            };

            // DOM Elements
            const bookSelect = document.getElementById('book-select');
            const chapterInput = document.getElementById('chapter-input');
            const goBtn = document.getElementById('go-btn');
            const searchInput = document.getElementById('search-input');
            const bibleDisplay = document.getElementById('bible-display');

            // Load Chapter
            function loadChapter() {
              const book = bookSelect.value;
                const chapter = chapterInput.value;

                  if (!book || !chapter) {
                      bibleDisplay.textContent = "Please select a book and chapter.";
                          return;
                            }

                              const data = bibleData[book]?.[chapter];
                                if (data) {
                                    bibleDisplay.innerHTML = `<strong>${bookSelect.options[bookSelect.selectedIndex].text} ${chapter}:</strong><br><br>${data}`;
                                      } else {
                                          bibleDisplay.textContent = "Chapter not available yet.";
                                            }
                                            }

                                            // Search
                                            searchInput.addEventListener('input', () => {
                                              const query = searchInput.value.toLowerCase();
                                                if (query.length < 3) return;

                                                  let results = [];
                                                    for (const book in bibleData) {
                                                        for (const chap in bibleData[book]) {
                                                              const text = bibleData[book][chap];
                                                                    if (text.toLowerCase().includes(query)) {
                                                                            results.push(`${book} ${chap}`);
                                                                                  }
                                                                                      }
                                                                                        }
                                                                                          bibleDisplay.innerHTML = results.length
                                                                                              ? `<strong>Found in:</strong><br>` + results.map(r => r.replace('genesis', 'Genesis')).join('<br>')
                                                                                                  : "No results found.";
                                                                                                  });

                                                                                                  // Event Listeners
                                                                                                  goBtn.addEventListener('click', loadChapter);
                                                                                                  bookSelect.addEventListener('change', () => { if (bookSelect.value) chapterInput.value = 1; loadChapter(); });
                                                                                                  chapterInput.addEventListener('change', loadChapter);

                                                                                                  // On Load
                                                                                                  window.onload = () => {
                                                                                                    bibleDisplay.textContent = "Welcome to Manglish Bible by BiNU. Select a book to begin.";
                                                                                                    };