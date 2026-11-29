currentpagenum = 1

function gotopage(pagenum){
    
    if (pagenum==currentpagenum){
        return
    }
    else{
        let pages = document.getElementById("content").children
        let page = pages[pagenum-1]
        page.style.display = "block"
        for (let i = 0; i < pages.length; i++){
            pages[i].style.opacity = "0%";
        }

        switch(currentpagenum){
            case 1:
                setbg("home-out_converted.gif");
                break;
            case 2:
                setbg('shop-out_converted.gif');
                break;
            case 3:
                setbg('signin-out_converted.gif');
                break;
            case 4:
                setbg('about-out_converted.gif');
                break;
            case 5:
                setbg('about-out_converted.gif');
                break;
            default:
                return;
        }

        setTimeout(()=>{
            for (let i = 0; i < pages.length; i++){
                pages[i].style.display = "none";
            }
            page.style.display = "block";
            page.style.opacity = "100%"
            switch(pagenum){
                case 1:
                    setbg("home-in_converted.gif");
                    setTimeout(()=>{
                        setbg("home.png")
                    },1500)
                    break;
                case 2:
                    setbg('shop-in_converted.gif');
                    setTimeout(()=>{
                        setbg("shop.png")
                    },1500)
                    break;
                case 3:
                    setbg('signin-in_converted.gif');
                    setTimeout(()=>{
                        setbg("signin.png")
                    },1500)
                    break;
                case 4:
                    setbg('about-in_converted.gif');
                    setTimeout(()=>{
                        setbg("about.png")
                    },1500)
                    break;
                case 5:
                    setbg('about-in_converted.gif');
                    setTimeout(()=>{
                        setbg("about.png")
                    },1500)
                    break;
                default:
                    return;
            }
        },1500)
    }
    currentpagenum = pagenum
}


function setbg(url){
    document.body.style.backgroundImage = `url(src/${url})`
}