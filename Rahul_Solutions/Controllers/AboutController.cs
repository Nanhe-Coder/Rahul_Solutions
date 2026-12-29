using Microsoft.AspNetCore.Mvc;

namespace Rahul_Solutions.Controllers
{

        [Route("about")]
        public class AboutController : Controller
        {
            [HttpGet("")]
            [HttpGet("company-overview")]
            public IActionResult CompanyOverview()
            {
                return View();
            }

            [HttpGet("mission-vision")]
            public IActionResult MissionVision()
            {
                return View();
            }

            [HttpGet("why-choose-us")]
            public IActionResult WhyChooseUs()
            {
                return View();
            }

            [HttpGet("our-team")]
            public IActionResult OurTeam()
            {
                return View();
            }

            [HttpGet("infrastructure")]
            public IActionResult Infrastructure()
            {
                return View();
            }
        }
    
}
