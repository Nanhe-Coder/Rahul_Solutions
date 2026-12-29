using Microsoft.AspNetCore.Mvc;

namespace Rahul_Solutions.Controllers
{
    public class ProductsController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
