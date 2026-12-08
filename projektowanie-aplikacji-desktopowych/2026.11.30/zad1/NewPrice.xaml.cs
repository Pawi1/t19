using System;
using System.Collections.Generic;
using System.Globalization;
using System.Text;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Shapes;

namespace zad1
{
    /// <summary>
    /// Interaction logic for NewPrice.xaml
    /// </summary>
    public partial class NewPrice : Window
    {
        public Fruit fruit;
        public NewPrice(Fruit f)
        {
            fruit = f;
            InitializeComponent();
            LoadInfo();
        }

        private void LoadInfo()
        {
            name.Text = fruit.Name;
            price.Text = fruit.Price.ToString("C2", CultureInfo.GetCultureInfo("pl-PL"));
            maker.Text = fruit.Maker;
        }

        private void OK_Click(object sender, RoutedEventArgs e)
        {
            fruit.Name = name.Text ?? fruit.Name;
            fruit.Price = double.Parse(price.Text, CultureInfo.GetCultureInfo("pl-PL"));
            fruit.Maker = maker.Text;
            DialogResult = true;
        }

        private void Cancel_Click(object sender, RoutedEventArgs e)
        {
            DialogResult = false;
        }
    }
}
