using Microsoft.AspNetCore.Mvc;

namespace Rahul_Solutions.Controllers
{
    public class BlogController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
