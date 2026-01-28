package com.qa.base;

import java.util.concurrent.TimeUnit;
import io.github.bonigarcia.wdm.WebDriverManager;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

import com.qa.util.ReadProperties;


/**
 * @author pravi
 * This class has common methods to start and close the browser for all the test cases
 *
 */
public class Base {
	public static WebDriver driver;
	public WebDriver initializeWebDriver() {
		
		/**
		 * @author pravi
		 * Return the driver object after launching the application URL
		 */

			//System.setProperty("webdriver.chrome.driver", "Driver/chromedriver.exe");
			//driver = new ChromeDriver();
		WebDriverManager.chromedriver().setup(); 
		driver = new ChromeDriver();
			driver.manage().timeouts().implicitlyWait(ReadProperties.implicitWaitTime(), TimeUnit.SECONDS);
			driver.manage().window().maximize();
			driver.get(ReadProperties.getappURL());
			return driver;
			

	}



/**
 * @author pravi
 * This method will close the browser
 */

public void closeBrowser() {
	driver.quit();
}
}