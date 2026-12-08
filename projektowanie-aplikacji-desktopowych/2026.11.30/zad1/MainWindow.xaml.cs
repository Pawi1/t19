using System.Globalization;
using System.IO;
using System.Text;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;
using System.Text.Json;
namespace zad1
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class MainWindow : Window
    {
        private int index = 0;
        private List<Fruit> fruits;
        public MainWindow()
        {
            InitializeComponent();
            fruits = new List<Fruit>();
            LoadFruits();
            ShowFruit();
        }

        private void LoadFruits()
        {
            if (!File.Exists("owoce.json"))
            {
                var reader = new StreamReader("owoce.txt");
                string? name;
                while ((name = reader.ReadLine()) != null)
                {
                    string price = reader.ReadLine() ?? "0";
                    fruits.Add(new Fruit(name, double.Parse(price, CultureInfo.GetCultureInfo("pl-PL"))));
                }
                reader.Close();
            }
            else
            {
                fruits = JsonSerializer.Deserialize<List<Fruit>>(File.ReadAllText("owoce.json")) ?? new();
            }
        }
        private void ShowFruit() 
        {
            owocName.Text = fruits[index].Name;
            owocPrice.Text = fruits[index].Price.ToString("C2",CultureInfo.GetCultureInfo("pl-PL"));
        }

        //new price
        private void NewPrice_Click(object sender, RoutedEventArgs e)
        {
            var dial = new NewPrice();
            dial.Owner = this;
            if (dial.ShowDialog() ?? false)
            {
                fruits[index].Price = dial.newPrice;
                ShowFruit();
            }
        }

        //prev
        private void PrevFruit_Click(object sender, RoutedEventArgs e)
        {
            index--;
            if (index < 0)
                index = fruits.Count - 1;
            ShowFruit();
        }
        //next
        private void NextFruit_Click(object sender, RoutedEventArgs e)
        {
            index++;
            if (index >= fruits.Count)
                index = 0;
            ShowFruit();
        }
    }
    public class Fruit(string name,double price)
    {
        public string Name { get; set; } = name;
        public double Price { get; set; } = price;
        public string Maker { get; set; }
        public Fruit(string name, double price, string maker) : this(name, price)
        {
            Maker = maker;
        }
    }
}