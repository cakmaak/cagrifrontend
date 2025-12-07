class BookNavigator {
    constructor() {
        this.currentLeftPage = 0; 
        this.currentRightPage = 0; 
        this.pages = document.querySelectorAll('.page');
        this.totalPages = this.pages.length;
        this.isFlipping = false;
        
        this.init();
    }

    init() {
     
        this.showPages();
        
        
        this.setupEventListeners();
    }

    setupEventListeners() {
     
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        prevBtn.addEventListener('click', () => this.goToPreviousPage());
        nextBtn.addEventListener('click', () => this.goToNextPage());
        
        
        document.addEventListener('keydown', (e) => {
            if (this.isFlipping) return;
            
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                this.goToPreviousPage();
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                this.goToNextPage();
            }
        });
        
       
        let touchStartX = 0;
        let touchEndX = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        });
        
       
        let wheelTimeout;
        document.addEventListener('wheel', (e) => {
            if (this.isFlipping) return;
            
            clearTimeout(wheelTimeout);
            wheelTimeout = setTimeout(() => {
                if (e.deltaY > 0) {
                    this.goToNextPage();
                } else if (e.deltaY < 0) {
                    this.goToPreviousPage();
                }
            }, 100);
        });
    }

    handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
               
                this.goToNextPage();
            } else {
               
                this.goToPreviousPage();
            }
        }
    }

    showPages() {
      
        this.pages.forEach((page) => {
            page.classList.remove('visible', 'hidden', 'flipped', 'flipping');
            
            const pageData = parseInt(page.getAttribute('data-page'));
            const isLeftPage = page.classList.contains('left-page');
            const isRightPage = page.classList.contains('right-page');
            const isCoverPage = page.classList.contains('cover-page');
            const isEndPage = page.classList.contains('end-page');
     
            if (isCoverPage && this.currentLeftPage === 0 && this.currentRightPage === 0) {
                page.classList.add('visible');
                page.style.zIndex = 100;
                page.style.transform = 'translateX(-50%)';
                return;
            } else if (isCoverPage) {
                page.classList.add('hidden');
                return;
            }
         
            if (isEndPage) {
                if (this.currentRightPage >= this.totalPages - 1) {
                    page.classList.add('visible');
                    page.style.zIndex = 100;
                    page.style.left = '50%';
                    page.style.transform = 'translateX(-50%)';
                } else {
                    page.classList.add('hidden');
                }
                return;
            }
            
           
            if (isLeftPage) {
                if (pageData === this.currentLeftPage) {
                    page.classList.add('visible');
                    page.classList.remove('hidden', 'flipped', 'coming-from-back');
                    page.style.zIndex = 50 + this.currentLeftPage;
                    page.style.transform = 'rotateY(0deg)';
                    page.style.opacity = '1';
                } else if (pageData < this.currentLeftPage && pageData > 0) {
                    page.classList.add('hidden', 'flipped');
                    page.classList.remove('visible', 'coming-from-back');
                    page.style.zIndex = Math.max(1, this.currentLeftPage - pageData);
                    page.style.transform = 'rotateY(-180deg)';
                    page.style.opacity = '0.3';
                } else if (pageData > this.currentLeftPage) {
                    page.classList.add('hidden');
                    page.classList.remove('visible', 'flipped', 'coming-from-back');
                    page.style.zIndex = 0;
                    page.style.transform = 'rotateY(0deg)';
                    page.style.opacity = '0';
                }
            }
            
        
            if (isRightPage) {
                if (pageData === this.currentRightPage) {
                    page.classList.add('visible');
                    page.classList.remove('hidden', 'flipped', 'coming-from-back');
                    page.style.zIndex = 50 + this.currentRightPage;
                    page.style.transform = 'rotateY(0deg)';
                    page.style.opacity = '1';
                } else if (pageData < this.currentRightPage && pageData > 0) {
                    page.classList.add('hidden', 'flipped');
                    page.classList.remove('visible', 'coming-from-back');
                    page.style.zIndex = Math.max(1, this.currentRightPage - pageData);
                    page.style.transform = 'rotateY(-180deg)';
                    page.style.opacity = '0.3';
                } else if (pageData > this.currentRightPage) {
                    page.classList.add('hidden');
                    page.classList.remove('visible', 'flipped', 'coming-from-back');
                    page.style.zIndex = 0;
                    page.style.transform = 'rotateY(0deg)';
                    page.style.opacity = '0';
                }
            }
        });
        
        this.updatePageIndicator();
        this.updateNavigationButtons();
    }

    goToNextPage() {
        if (this.isFlipping) return;
        
      
        if (this.currentLeftPage === 0 && this.currentRightPage === 0) {
            this.currentLeftPage = 1;
            this.currentRightPage = 2;
            this.showPages();
            return;
        }
        
     
        const nextLeftPage = this.currentLeftPage + 2;
        const nextRightPage = this.currentRightPage + 2;
        
        if (nextRightPage >= this.totalPages) {
            return;
        }
        
        this.isFlipping = true;
        
    
        const currentLeftPageEl = Array.from(this.pages).find(p => 
            parseInt(p.getAttribute('data-page')) === this.currentLeftPage && 
            p.classList.contains('left-page')
        );
        
        const currentRightPageEl = Array.from(this.pages).find(p => 
            parseInt(p.getAttribute('data-page')) === this.currentRightPage && 
            p.classList.contains('right-page')
        );
        
        const newLeftPageEl = Array.from(this.pages).find(p => 
            parseInt(p.getAttribute('data-page')) === nextLeftPage && 
            p.classList.contains('left-page')
        );
        
        const newRightPageEl = Array.from(this.pages).find(p => 
            parseInt(p.getAttribute('data-page')) === nextRightPage && 
            p.classList.contains('right-page')
        );
        
   
        if (newLeftPageEl) {
            newLeftPageEl.style.display = 'block';
            newLeftPageEl.style.zIndex = 1;
            newLeftPageEl.style.transform = 'rotateY(0deg) translateZ(-100px)';
            newLeftPageEl.style.opacity = '0';
        }
        
        if (newRightPageEl) {
            newRightPageEl.style.display = 'block';
            newRightPageEl.style.zIndex = 1;
            newRightPageEl.style.transform = 'rotateY(0deg) translateZ(-100px)';
            newRightPageEl.style.opacity = '0';
        }
        
  
        if (currentLeftPageEl) {
            currentLeftPageEl.style.zIndex = 200;
            currentLeftPageEl.style.transform = 'rotateY(0deg) translateZ(50px)';
           
            setTimeout(() => {
                currentLeftPageEl.classList.add('flipping');
            }, 50);
        }
        
        if (currentRightPageEl) {
            currentRightPageEl.style.zIndex = 200;
            currentRightPageEl.style.transform = 'rotateY(0deg) translateZ(50px)';
            setTimeout(() => {
                currentRightPageEl.classList.add('flipping');
            }, 50);
        }
        
        
        setTimeout(() => {
            if (newLeftPageEl) {
                newLeftPageEl.style.zIndex = 150;
                newLeftPageEl.style.transform = 'rotateY(0deg) translateZ(0px)';
                newLeftPageEl.style.transition = 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s, z-index 0s ease 0.4s';
            }
            
            if (newRightPageEl) {
                newRightPageEl.style.zIndex = 150;
                newRightPageEl.style.transform = 'rotateY(0deg) translateZ(0px)';
                newRightPageEl.style.transition = 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s, z-index 0s ease 0.4s';
            }
        }, 500);
        
        setTimeout(() => {
           
            if (newLeftPageEl) {
                newLeftPageEl.style.zIndex = 50 + nextLeftPage;
                newLeftPageEl.style.opacity = '1';
                newLeftPageEl.style.transform = 'rotateY(0deg)';
                newLeftPageEl.style.transition = '';
            }
            
            if (newRightPageEl) {
                newRightPageEl.style.zIndex = 50 + nextRightPage;
                newRightPageEl.style.opacity = '1';
                newRightPageEl.style.transform = 'rotateY(0deg)';
                newRightPageEl.style.transition = '';
            }
            
            
            this.currentLeftPage = nextLeftPage;
            this.currentRightPage = nextRightPage;
            this.showPages();
            
            setTimeout(() => {
                if (currentLeftPageEl) {
                    currentLeftPageEl.classList.remove('flipping');
                    currentLeftPageEl.classList.add('flipped');
                    currentLeftPageEl.style.zIndex = Math.max(1, this.currentLeftPage - 2);
                }
                
                if (currentRightPageEl) {
                    currentRightPageEl.classList.remove('flipping');
                    currentRightPageEl.classList.add('flipped');
                    currentRightPageEl.style.zIndex = Math.max(1, this.currentRightPage - 2);
                }
                
                this.isFlipping = false;
            }, 300);
        }, 1500);
    }

    goToPreviousPage() {
        if (this.isFlipping) return;
        

        if (this.currentLeftPage === 1 && this.currentRightPage === 2) {
            this.currentLeftPage = 0;
            this.currentRightPage = 0;
            this.showPages();
            return;
        }
        
    
        if (this.currentLeftPage === 0 && this.currentRightPage === 0) {
            return;
        }
        
        const prevLeftPage = this.currentLeftPage - 2;
        const prevRightPage = this.currentRightPage - 2;
        
        if (prevLeftPage < 1) {
            return;
        }
        
        this.isFlipping = true;
        
      
        const currentLeftPageEl = Array.from(this.pages).find(p => 
            parseInt(p.getAttribute('data-page')) === this.currentLeftPage && 
            p.classList.contains('left-page')
        );
        
        const currentRightPageEl = Array.from(this.pages).find(p => 
            parseInt(p.getAttribute('data-page')) === this.currentRightPage && 
            p.classList.contains('right-page')
        );
        
        const prevLeftPageEl = Array.from(this.pages).find(p => 
            parseInt(p.getAttribute('data-page')) === prevLeftPage && 
            p.classList.contains('left-page')
        );
        
        const prevRightPageEl = Array.from(this.pages).find(p => 
            parseInt(p.getAttribute('data-page')) === prevRightPage && 
            p.classList.contains('right-page')
        );
      
        if (prevLeftPageEl) {
            prevLeftPageEl.style.display = 'block';
            prevLeftPageEl.style.zIndex = 1;
            prevLeftPageEl.style.transform = 'rotateY(-180deg) translateZ(-100px)';
            prevLeftPageEl.style.opacity = '0';
        }
        
        if (prevRightPageEl) {
            prevRightPageEl.style.display = 'block';
            prevRightPageEl.style.zIndex = 1;
            prevRightPageEl.style.transform = 'rotateY(-180deg) translateZ(-100px)';
            prevRightPageEl.style.opacity = '0';
        }
        
        
        if (currentLeftPageEl) {
            currentLeftPageEl.style.zIndex = 200;
            currentLeftPageEl.style.transform = 'rotateY(-180deg) translateZ(50px)';
            currentLeftPageEl.classList.remove('flipped');
            setTimeout(() => {
                currentLeftPageEl.classList.add('flipping');
            }, 50);
        }
        
        if (currentRightPageEl) {
            currentRightPageEl.style.zIndex = 200;
            currentRightPageEl.style.transform = 'rotateY(-180deg) translateZ(50px)';
            currentRightPageEl.classList.remove('flipped');
            setTimeout(() => {
                currentRightPageEl.classList.add('flipping');
            }, 50);
        }
        
        // Yarı yolda önceki sayfaları öne getir
        setTimeout(() => {
            if (prevLeftPageEl) {
                prevLeftPageEl.style.zIndex = 150;
                prevLeftPageEl.style.transform = 'rotateY(-180deg) translateZ(0px)';
                prevLeftPageEl.style.transition = 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s, z-index 0s ease 0.4s';
            }
            
            if (prevRightPageEl) {
                prevRightPageEl.style.zIndex = 150;
                prevRightPageEl.style.transform = 'rotateY(-180deg) translateZ(0px)';
                prevRightPageEl.style.transition = 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s, z-index 0s ease 0.4s';
            }
        }, 500);
        
        setTimeout(() => {
            // Önceki sayfaları tamamen öne getir
            if (prevLeftPageEl) {
                prevLeftPageEl.style.zIndex = 50 + prevLeftPage;
                prevLeftPageEl.style.opacity = '1';
                prevLeftPageEl.style.transform = 'rotateY(0deg)';
                prevLeftPageEl.style.transition = '';
            }
            
            if (prevRightPageEl) {
                prevRightPageEl.style.zIndex = 50 + prevRightPage;
                prevRightPageEl.style.opacity = '1';
                prevRightPageEl.style.transform = 'rotateY(0deg)';
                prevRightPageEl.style.transition = '';
            }
            
            // Sayfa numaralarını güncelle
            this.currentLeftPage = prevLeftPage;
            this.currentRightPage = prevRightPage;
            this.showPages();
            
            setTimeout(() => {
                if (currentLeftPageEl) {
                    currentLeftPageEl.classList.remove('flipping');
                    currentLeftPageEl.style.zIndex = this.currentLeftPage + 2;
                }
                
                if (currentRightPageEl) {
                    currentRightPageEl.classList.remove('flipping');
                    currentRightPageEl.style.zIndex = this.currentRightPage + 2;
                }
                
                this.isFlipping = false;
            }, 300);
        }, 1500);
    }

    updatePageIndicator() {
        let currentPageNum = 0;
        
        if (this.currentLeftPage === 0 && this.currentRightPage === 0) {
            currentPageNum = 1;
        } else {
            // Sol ve sağ sayfa numaralarının ortalamasını göster
            currentPageNum = Math.floor((this.currentLeftPage + this.currentRightPage) / 2);
        }
        
        document.getElementById('currentPage').textContent = currentPageNum;
        document.getElementById('totalPages').textContent = this.totalPages;
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        const isAtStart = this.currentLeftPage === 0 && this.currentRightPage === 0;
        const nextRightPage = this.currentRightPage + 2;
        const isAtEnd = nextRightPage >= this.totalPages;
        
        prevBtn.disabled = isAtStart;
        nextBtn.disabled = isAtEnd;
    }
}

// Sayfa yüklendiğinde başlat
document.addEventListener('DOMContentLoaded', () => {
    new BookNavigator();
});
